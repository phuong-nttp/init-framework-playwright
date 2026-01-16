import { test, expect } from '../fixtures/phantomExtension';
import dotenv from 'dotenv';

const env = dotenv.config().parsed;

test('setup Phantom and send message', async ({ context }) => {
    const page = await context.newPage();

    await page.goto('https://app.lfg.land', {
        waitUntil: 'networkidle'
    });

    await page.waitForTimeout(10000);
});
