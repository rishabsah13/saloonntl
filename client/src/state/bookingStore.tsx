import React, { createContext, PropsWithChildren, useContext, useState } from 'react';

type Booking = {
  id: string;
  service: string;
  date: string;
  time: string;
  status: 'Upcoming' | 'Completed';
};

type BookingContextValue = {
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
};

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

export function BookingProvider({ children }: PropsWithChildren) {
  const [bookings, setBookings] = useState<Booking[]>([]);

  const addBooking = (booking: Booking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  return (
    <BookingContext.Provider value={{ bookings, addBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBookings must be used inside BookingProvider');
  }
  return ctx;
}