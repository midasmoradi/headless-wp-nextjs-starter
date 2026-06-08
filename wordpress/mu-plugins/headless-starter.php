<?php
/**
 * Headless WP + Next.js starter — WordPress layer.
 *
 * @package HeadlessWPNextjsStarter
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * CORS for the decoupled frontend.
 */
add_action(
	'init',
	static function (): void {
		$origin = defined( 'HEADLESS_FRONTEND_URL' ) ? HEADLESS_FRONTEND_URL : 'http://localhost:3000';

		if ( isset( $_SERVER['HTTP_ORIGIN'] ) && $_SERVER['HTTP_ORIGIN'] === $origin ) {
			header( 'Access-Control-Allow-Origin: ' . esc_url_raw( $origin ) );
			header( 'Access-Control-Allow-Methods: GET, POST, OPTIONS' );
			header( 'Access-Control-Allow-Headers: Content-Type, Authorization, X-Headless-Secret' );
			header( 'Access-Control-Allow-Credentials: true' );
		}

		if ( 'OPTIONS' === ( $_SERVER['REQUEST_METHOD'] ?? '' ) ) {
			status_header( 200 );
			exit;
		}
	}
);

/**
 * Example ACF field group — extend or replace in your project.
 */
add_action(
	'acf/init',
	static function (): void {
		if ( ! function_exists( 'acf_add_local_field_group' ) ) {
			return;
		}

		acf_add_local_field_group(
			[
				'key'                   => 'group_headless_starter_content',
				'title'                 => 'Headless Content Fields',
				'fields'                => [
					[
						'key'   => 'field_hero_title',
						'label' => 'Hero Title',
						'name'  => 'hero_title',
						'type'  => 'text',
					],
					[
						'key'   => 'field_hero_subtitle',
						'label' => 'Hero Subtitle',
						'name'  => 'hero_subtitle',
						'type'  => 'textarea',
						'rows'  => 2,
					],
					[
						'key'   => 'field_cta_label',
						'label' => 'CTA Label',
						'name'  => 'cta_label',
						'type'  => 'text',
					],
					[
						'key'   => 'field_cta_url',
						'label' => 'CTA URL',
						'name'  => 'cta_url',
						'type'  => 'url',
					],
				],
				'location'              => [
					[
						[
							'param'    => 'post_type',
							'operator' => '==',
							'value'    => 'page',
						],
					],
				],
				'show_in_graphql'       => 1,
				'graphql_field_name'    => 'contentFields',
			]
		);
	}
);

add_filter(
	'acf/settings/save_json',
	static fn(): string => WP_CONTENT_DIR . '/acf-json'
);

add_filter(
	'acf/settings/load_json',
	static function ( array $paths ): array {
		$paths[] = WP_CONTENT_DIR . '/acf-json';
		return $paths;
	}
);

/**
 * Trigger Next.js on-demand revalidation when content changes.
 */
add_action(
	'save_post',
	static function ( int $post_id ): void {
		if ( wp_is_post_revision( $post_id ) || wp_is_post_autosave( $post_id ) ) {
			return;
		}

		$frontend = defined( 'HEADLESS_FRONTEND_URL' ) ? HEADLESS_FRONTEND_URL : '';
		$secret   = defined( 'HEADLESS_REVALIDATE_SECRET' ) ? HEADLESS_REVALIDATE_SECRET : get_option( 'headless_revalidate_secret', '' );

		if ( ! $frontend || ! $secret ) {
			return;
		}

		$post = get_post( $post_id );
		if ( ! $post || 'publish' !== $post->post_status ) {
			return;
		}

		$paths = [ '/' ];

		if ( 'post' === $post->post_type ) {
			$paths[] = '/posts';
			$paths[] = '/posts/' . $post->post_name;
		}

		if ( 'page' === $post->post_type ) {
			$paths[] = '/' . $post->post_name;
		}

		wp_remote_post(
			trailingslashit( $frontend ) . 'api/revalidate',
			[
				'timeout' => 5,
				'headers' => [
					'Content-Type'    => 'application/json',
					'X-Headless-Secret' => $secret,
				],
				'body'    => wp_json_encode( [ 'paths' => array_values( array_unique( $paths ) ) ] ),
			]
		);
	},
	20,
	1
);
