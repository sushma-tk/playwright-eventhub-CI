import { expect } from '@playwright/test';

export class BookingsPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'My Bookings' });
    this.bookingCards = page.getByTestId('booking-card');
  }

  // Put the token in the browser, so the site opens already logged in
  async setToken(token) {
    await this.page.addInitScript(value => {
      window.localStorage.setItem('eventhub_token', value);
    }, token1);
  }

  async goTo() {
    await this.page.goto('/bookings');
    await expect(this.heading).toBeVisible();
  }

  // Find one booking card by its reference code
  getCard(bookingRef) {
    return this.bookingCards.filter({ hasText: bookingRef });
  }

  async openDetails(bookingRef) {
    await this.getCard(bookingRef).getByText('View Details').click();
  }
}