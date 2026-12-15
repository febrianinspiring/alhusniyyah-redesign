<?php
/**
 * Pondok Pesantren Modern Al Husniyyah — Shortcode Pusat Informasi & Artikel (Dinamis WordPress Posts)
 * Pasang di: WPCode -> Add Snippet -> PHP Snippet -> Run Everywhere
 *
 * Shortcode tersedia:
 * 1. [ah_informasi_tabs]                       -> Tombol filter kategori otomatis dari kategori WordPress
 * 2. [ah_informasi_grid posts="6" category=""] -> Grid artikel terbaru dari WordPress Posts
 * 3. [ah_informasi_arsip posts="5" offset="0"] -> Daftar "Informasi Sebelumnya" di sidebar
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * 1. Shortcode Filter Tabs Kategori Otomatis: [ah_informasi_tabs]
 */
add_shortcode( 'ah_informasi_tabs', function () {
	$categories = get_categories( array(
		'orderby'    => 'name',
		'order'      => 'ASC',
		'hide_empty' => true,
	) );

	ob_start();
	?>
	<div class="ah-dyn-tabs" role="tablist" aria-label="Filter kategori informasi">
		<button type="button" class="ah-dyn-tab ah-info-tab ah-info-tab-all is-active" role="tab" aria-selected="true">
			Semua
		</button>
		<?php if ( ! empty( $categories ) && ! is_wp_error( $categories ) ) : ?>
			<?php foreach ( $categories as $cat ) : ?>
				<button type="button" class="ah-dyn-tab ah-info-tab ah-info-tab-<?php echo esc_attr( $cat->slug ); ?>" role="tab" aria-selected="false">
					<?php echo esc_html( $cat->name ); ?>
				</button>
			<?php endforeach; ?>
		<?php endif; ?>
	</div>
	<?php
	return ob_get_clean();
} );

/**
 * 2. Shortcode Grid Artikel Dinamis: [ah_informasi_grid posts="6" category=""]
 */
add_shortcode( 'ah_informasi_grid', function ( $atts ) {
	$atts = shortcode_atts( array(
		'posts'    => 6,
		'category' => '',
	), $atts, 'ah_informasi_grid' );

	$args = array(
		'post_type'           => 'post',
		'post_status'         => 'publish',
		'posts_per_page'      => max( 1, intval( $atts['posts'] ) ),
		'ignore_sticky_posts' => true,
	);

	if ( ! empty( $atts['category'] ) ) {
		$args['category_name'] = sanitize_text_field( $atts['category'] );
	}

	$query = new WP_Query( $args );
	$fallback_img = 'https://alhusniyyah.ponpes.id/wp-content/uploads/2026/09/Gedung-Sekolah.webp';

	ob_start();

	if ( $query->have_posts() ) : ?>
		<div class="ah-dyn-grid">
			<?php
			while ( $query->have_posts() ) :
				$query->the_post();
				$post_id    = get_the_ID();
				$thumb_url  = get_the_post_thumbnail_url( $post_id, 'large' );
				$img_url    = $thumb_url ? $thumb_url : $fallback_img;
				$cats       = get_the_category( $post_id );
				$cat_classes = array();
				$cat_name   = 'Informasi';

				if ( ! empty( $cats ) ) {
					$cat_name = $cats[0]->name;
					foreach ( $cats as $c ) {
						$cat_classes[] = 'ah-cat-' . sanitize_html_class( $c->slug );
					}
				}

				$excerpt = get_the_excerpt();
				if ( empty( $excerpt ) ) {
					$excerpt = wp_strip_all_tags( get_the_content() );
				}
				$excerpt = wp_trim_words( $excerpt, 24, '...' );
				?>
				<article class="ah-dyn-card ah-info-card <?php echo esc_attr( implode( ' ', $cat_classes ) ); ?>">
					<a href="<?php the_permalink(); ?>" class="ah-dyn-card-media">
						<img
							src="<?php echo esc_url( $img_url ); ?>"
							alt="<?php echo esc_attr( get_the_title() ); ?>"
							loading="lazy"
						/>
					</a>
					<div class="ah-dyn-card-body">
						<div class="ah-dyn-meta">
							<span class="ah-dyn-badge"><?php echo esc_html( $cat_name ); ?></span>
							<span class="ah-dyn-date"><?php echo esc_html( get_the_date( 'j F Y' ) ); ?></span>
						</div>
						<h3 class="ah-dyn-title">
							<a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
						</h3>
						<p class="ah-dyn-excerpt"><?php echo esc_html( $excerpt ); ?></p>
						<a href="<?php the_permalink(); ?>" class="ah-dyn-readmore">
							Baca Selengkapnya &rarr;
						</a>
					</div>
				</article>
			<?php endwhile; ?>
		</div>
		<div class="ah-dyn-empty" hidden>
			<p>Belum ada artikel pada kategori ini.</p>
		</div>
		<?php
		wp_reset_postdata();
	else :
		?>
		<div class="ah-dyn-empty">
			<p>Belum ada artikel atau pengumuman yang diterbitkan. Silakan tambahkan artikel baru melalui menu <strong>Posts &rarr; Add New</strong> di WordPress.</p>
		</div>
		<?php
	endif;

	return ob_get_clean();
} );

/**
 * 3. Shortcode Daftar Sidebar "Informasi Sebelumnya": [ah_informasi_arsip posts="5" offset="0"]
 */
add_shortcode( 'ah_informasi_arsip', function ( $atts ) {
	$atts = shortcode_atts( array(
		'posts'  => 5,
		'offset' => 0,
	), $atts, 'ah_informasi_arsip' );

	$query = new WP_Query( array(
		'post_type'           => 'post',
		'post_status'         => 'publish',
		'posts_per_page'      => max( 1, intval( $atts['posts'] ) ),
		'offset'              => max( 0, intval( $atts['offset'] ) ),
		'ignore_sticky_posts' => true,
	) );

	ob_start();

	if ( $query->have_posts() ) : ?>
		<ul class="ah-dyn-archive-list">
			<?php
			while ( $query->have_posts() ) :
				$query->the_post();
				$cats = get_the_category();
				$cat_label = ! empty( $cats ) ? $cats[0]->name : 'Artikel';
				?>
				<li class="ah-info-archive-row ah-dyn-archive-item">
					<span class="ah-dyn-archive-meta">
						<?php echo esc_html( get_the_date( 'F Y' ) . ' · ' . $cat_label ); ?>
					</span>
					<a href="<?php the_permalink(); ?>" class="ah-dyn-archive-link">
						<?php the_title(); ?>
					</a>
				</li>
			<?php endwhile; ?>
		</ul>
		<?php
		wp_reset_postdata();
	else :
		?>
		<p class="ah-dyn-archive-empty">Belum ada arsip informasi sebelumnya.</p>
		<?php
	endif;

	return ob_get_clean();
} );
