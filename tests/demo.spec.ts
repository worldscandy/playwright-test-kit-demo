import { test, expect } from '@playwright/test';
import { prepareForStableScreenshot, getViewportSize, captureAndAttachScreenshot } from '../playwright-test-kit/helpers/test-helpers';

/**
 * Playwright Test Kit Demo Tests
 *
 * このデモテストは、playwright-test-kitの20デバイス構成で実行されます
 */

test.describe('デモサイト - 基本機能テスト', () => {
  test('ページが正しく表示される', async ({ page }) => {
    await page.goto('/');

    // タイトルを確認
    await expect(page).toHaveTitle(/Playwright Test Kit Demo/);

    // ヘッダーが表示されることを確認
    await expect(page.locator('header')).toBeVisible();

    // ロゴが表示されることを確認
    await expect(page.locator('.logo')).toContainText('Playwright Test Kit');
  });

  test('ナビゲーションリンクが表示される', async ({ page }, testInfo) => {
    await page.goto('/');

    const { width } = getViewportSize(page);

    if (width <= 768) {
      // モバイル: ハンバーガーメニューボタンが表示される
      const menuToggle = page.locator('#menuToggle');
      await expect(menuToggle).toBeVisible();

      // メニューをクリック
      await menuToggle.click();

      // ナビゲーションリンクが表示される
      await expect(page.locator('#navLinks')).toHaveClass(/active/);
    } else {
      // デスクトップ: ナビゲーションリンクが直接表示される
      await expect(page.locator('.nav-links')).toBeVisible();
      await expect(page.locator('.nav-links a')).toHaveCount(4);
    }
  });

  test('主な機能カードが表示される', async ({ page }) => {
    await page.goto('/');

    // フィーチャーカードが3つ表示される
    const featureCards = page.locator('.feature-card');
    await expect(featureCards).toHaveCount(3);

    // 各カードのタイトルを確認
    await expect(featureCards.nth(0)).toContainText('20デバイス構成');
    await expect(featureCards.nth(1)).toContainText('ビジュアルリグレッション');
    await expect(featureCards.nth(2)).toContainText('Docker対応');
  });

  test('モーダルが正しく動作する', async ({ page }) => {
    await page.goto('/');

    // モーダルが最初は非表示
    const modal = page.locator('#modal');
    await expect(modal).not.toHaveClass(/active/);

    // モーダルを開くボタンをクリック
    await page.click('#openModal');

    // モーダルが表示される
    await expect(modal).toHaveClass(/active/);
    await expect(page.locator('.modal-content')).toBeVisible();

    // モーダルを閉じるボタンをクリック
    await page.click('#closeModal');

    // モーダルが非表示になる
    await expect(modal).not.toHaveClass(/active/);
  });

  test('ギャラリーが正しく動作する', async ({ page }) => {
    await page.goto('/');

    // ギャラリーアイテムが3つ存在する
    const galleryItems = page.locator('.gallery-item');
    await expect(galleryItems).toHaveCount(3);

    // ドットナビゲーションが3つ表示される
    const dots = page.locator('.gallery-dot');
    await expect(dots).toHaveCount(3);

    // 最初のドットがアクティブ
    await expect(dots.nth(0)).toHaveClass(/active/);

    // 2番目のドットをクリック
    await dots.nth(1).click();

    // 2番目のドットがアクティブになる
    await page.waitForTimeout(500); // アニメーション待機
    await expect(dots.nth(1)).toHaveClass(/active/);
  });
});

test.describe('デモサイト - ビジュアルリグレッションテスト', () => {
  test('トップページのビジュアル確認', async ({ page }, testInfo) => {
    await page.goto('/');
    await prepareForStableScreenshot(page);

    // デバイス名をファイル名に含める
    const deviceName = testInfo.project.name.replace(/\s+/g, '-').replace(/[()]/g, '');
    await expect(page).toHaveScreenshot(`homepage-${deviceName}.png`, {
      fullPage: true,
    });
  });

  test('モーダル表示のビジュアル確認', async ({ page }, testInfo) => {
    await page.goto('/');

    // モーダルを開く
    await page.click('#openModal');
    await page.waitForSelector('.modal.active');

    await prepareForStableScreenshot(page);

    const deviceName = testInfo.project.name.replace(/\s+/g, '-').replace(/[()]/g, '');
    await expect(page).toHaveScreenshot(`modal-${deviceName}.png`, {
      fullPage: true,
    });
  });
});

test.describe('デモサイト - レスポンシブデザインテスト', () => {
  test('ビューポートサイズに応じたレイアウト', async ({ page }, testInfo) => {
    await page.goto('/');

    const { width } = getViewportSize(page);

    // スクリーンショットを添付
    await prepareForStableScreenshot(page);
    await captureAndAttachScreenshot(page, testInfo, `Viewport ${width}px`);

    // フィーチャーカードのレイアウトを確認
    const features = page.locator('.features');
    const featureCards = page.locator('.feature-card');

    // すべてのデバイスで3つのカードが表示される
    await expect(featureCards).toHaveCount(3);

    if (width <= 768) {
      // モバイル: 1カラムレイアウト
      // すべてのカードが縦に並ぶ
      const firstCardBox = await featureCards.nth(0).boundingBox();
      const secondCardBox = await featureCards.nth(1).boundingBox();

      if (firstCardBox && secondCardBox) {
        // 2番目のカードが1番目のカードより下にあることを確認
        expect(secondCardBox.y).toBeGreaterThan(firstCardBox.y + firstCardBox.height - 50);
      }
    }
    // デスクトップでは複数カラムになる可能性があるが、
    // グリッドの自動調整なので厳密なレイアウトチェックは不要
  });

  test('テキストの可読性', async ({ page }) => {
    await page.goto('/');

    // ヒーローセクションのタイトルが読める
    const heroTitle = page.locator('.hero h1');
    await expect(heroTitle).toBeVisible();
    await expect(heroTitle).toContainText('Playwright Test Kit Demo');

    // コンテナの幅が適切
    const container = page.locator('.container').first();
    const box = await container.boundingBox();

    if (box) {
      // 最大幅が1200px以下であることを確認
      expect(box.width).toBeLessThanOrEqual(1200);
    }
  });
});
