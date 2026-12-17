import { expect, request } from '@playwright/test';
import { API_URL } from './testData';

export class ApiUtils {
  // Login with the .env details and save the token
  async login() {
    const loginContext = await request.newContext();
    const response = await loginContext.post(API_URL + '/auth/login', {
      data: { email: process.env.EVENTHUB_EMAIL, password: process.env.EVENTHUB_PASSWORD },
    });
    expect(response.ok()).toBeTruthy();
    this.token = (await response.json()).token;
    await loginContext.dispose();

    // All calls below use this context, so they all send the token
    this.apiContext = await request.newContext({
      baseURL: API_URL + '/',
      extraHTTPHeaders: { Authorization: 'Bearer ' + this.token },
    });
  }

  // Find an event with enough available seats
  async getAvailableEvent(quantity) {
    const response = await this.apiContext.get('events');
    const events = (await response.json()).data;
    const event = events.find(e => e.availableSeats >= quantity);
    expect(event, `No event has at least ${quantity} available seats`).toBeTruthy();
    return event;
  }

  async createBooking(eventId, quantity, customer) {
    const response = await this.apiContext.post('bookings', {
      data: {
        eventId: eventId,
        quantity: quantity,
        customerName: customer.name,
        customerEmail: customer.email,
        customerPhone: customer.phone,
      },
    });
    expect(response.ok()).toBeTruthy();
    return (await response.json()).data;
  }

  // These two return the full response, so the test can check the status
  async getBookingByRef(bookingRef) {
    return await this.apiContext.get('bookings/ref/' + bookingRef);
  }

  async cancelBooking(bookingId) {
    return await this.apiContext.delete('bookings/' + bookingId);
  }

  async close() {
    await this.apiContext.dispose();
  }
}