import { expect } from '@playwright/test';

export class BookingDetailsPage {
  constructor(page) {
    this.page = page;
    this.details = page.locator('body');
  }

  async verifyPageOpened(bookingId) {
    await expect(this.page).toHaveURL('/bookings/' + bookingId);
  }

  async verifyText(text) {
    await expect(this.details).toContainText(text);
  }
}