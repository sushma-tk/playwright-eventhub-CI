import { test, expect } from '@playwright/test';
import { BookingsPage } from '../pages/BookingsPage';
import { BookingDetailsPage } from '../pages/BookingDetailsPage';
import { ApiUtils } from '../utils/ApiUtils';
import { QUANTITY, CUSTOMER } from '../utils/testData';

const api = new ApiUtils();

test.beforeAll(async () => {
  await api.login();
});

test.afterAll(async () => {
  await api.close();
});

test('Create booking via API, verify in UI, cancel via API', async ({ page }) => {
  const bookingsPage = new BookingsPage(page);
  const bookingDetailsPage = new BookingDetailsPage(page);

  // 1. Create booking via API
  const event = await api.getAvailableEvent(QUANTITY);
  const expectedTotal = String(Number(event.price) * QUANTITY);
  const formattedTotal = '$' + Number(expectedTotal).toLocaleString('en-US');
  const booking = await api.createBooking(event.id, QUANTITY, CUSTOMER);

  try {
    // 2. Look up the booking via API
    const lookupResponse = await api.getBookingByRef(booking.bookingRef);
    const lookup = (await lookupResponse.json()).data;
    expect(lookup.id).toBe(booking.id);
    expect(lookup.bookingRef).toBe(booking.bookingRef);
    expect(lookup.quantity).toBe(QUANTITY);
    expect(lookup.totalPrice).toBe(booking.totalPrice);

    // 3. Check the card on My Bookings
    await bookingsPage.setToken(api.token);
    await bookingsPage.goTo();
    const card = bookingsPage.getCard(booking.bookingRef);
    await expect(card).toContainText(event.title);
    await expect(card).toContainText(QUANTITY + ' ticket');
    await expect(card).toContainText(formattedTotal);

    // 4. Check the details page
    await bookingsPage.openDetails(booking.bookingRef);
    await bookingDetailsPage.verifyPageOpened(booking.id);
    await bookingDetailsPage.verifyText(booking.bookingRef);
    await bookingDetailsPage.verifyText(event.title);
    await bookingDetailsPage.verifyText(event.category);
    await bookingDetailsPage.verifyText(event.city);
    await bookingDetailsPage.verifyText(formattedTotal);
    await bookingDetailsPage.verifyText(CUSTOMER.email);

    // 5. Cancel via API, then lookup should fail
    const cancelResponse = await api.cancelBooking(booking.id);
    expect(cancelResponse.ok()).toBeTruthy();
    const afterCancel = await api.getBookingByRef(booking.bookingRef);
    expect(afterCancel.status()).toBe(404);

    // 6. Card should be gone from My Bookings
    await bookingsPage.goTo();
    await expect(bookingsPage.getCard(booking.bookingRef)).toHaveCount(0);
  } finally {
    // Cleanup if the test failed early. If already cancelled, this does nothing.
    await api.cancelBooking(booking.id);
  }
});