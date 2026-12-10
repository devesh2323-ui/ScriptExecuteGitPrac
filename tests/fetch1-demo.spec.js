import { test } from '@playwright/test';

test('Ayush Details', async ({ page }) => {
  console.log("This is Mr.Ayush");

  function fetchDemo() {
    console.log("Changes added by Developer 1");
}

fetchDemo();
  
});