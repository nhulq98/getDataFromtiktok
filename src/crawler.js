
import { chromium } from 'playwright-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';

chromium.use(StealthPlugin());

export async function crawlLatestVideo(
  username
) {
  const browser =
    await chromium.launch({
      headless: false
    });

  const context =
    await browser.newContext({
      viewport: {
        width: 1366,
        height: 768
      },
      userAgent:
        'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136 Safari/537.36'
    });

  const page =
    await context.newPage();

  let latestVideo = null;

  page.on(
    'response',
    async response => {
      try {
        const url =
          response.url();

        console.log(url);

        if (
          url.includes(
            '/api/post/item_list/'
          ) ||
          url.includes(
            '/api/user/post/item_list/'
          )
        ) {
          const json =
            await response.json();

          console.log(
            JSON.stringify(
              json,
              null,
              2
            ).slice(0, 3000)
          );

          const items =
            json?.itemList ||
            [];

          if (
            items.length > 0
          ) {
            const item =
              items[0];

            latestVideo = {
              id: item.id,
              desc: item.desc,
              createTime:
                item.createTime,
              cover:
                item.video?.cover,
              stats:
                item.stats,
              url:
                `https://www.tiktok.com/@${username}/video/${item.id}`
            };
          }
        }
      } catch (err) {
        console.log(
          err.message
        );
      }
    }
  );

  try {
    await page.goto(
      `https://www.tiktok.com/@${username}`,
      {
        waitUntil:
          'networkidle',
        timeout: 60000
      }
    );

    for (
      let i = 0;
      i < 5;
      i++
    ) {
      await page.mouse.wheel(
        0,
        3000
      );

      await page.waitForTimeout(
        2000
      );
    }

    await page.waitForTimeout(
      5000
    );

    if (!latestVideo) {
      const links =
        await page.$$eval(
          'a[href*="/video/"]',
          els =>
            els.map(
              e => e.href
            )
        );

      console.log(
        'fallback:',
        links
      );

      if (
        links.length > 0
      ) {
        latestVideo = {
          url: links[0]
        };
      }
    }

    if (!latestVideo) {
      throw new Error(
        'Cannot get latest video'
      );
    }

    return latestVideo;
  } finally {
    await browser.close();
  }
}

