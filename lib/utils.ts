import dayjs from "dayjs/esm";

/**
 * Formats a number into a standard U.S. currency string.
 * Defaults to USD ($) and ensures exactly two decimal places.
 * 
 * @param value The numeric value to format.
 * @param currency The currency code (e.g., 'USD', 'EUR'). Defaults to 'USD'.
 * @returns The formatted currency string.
 */
export const formatCurrency = (value: number, currency: string = 'USD'): string => {
  try {
    // Check if the value is valid before processing
    if (isNaN(value) || !isFinite(value)) {
      return "Invalid Amount";
    }

    // Use the built-in IntLFormatter for reliable formatting
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(value);
  } catch (error) {
    // Fallback mechanism if Intl.NumberFormat fails for some reason
    console.error("Currency formatting failed:", error);
    return `${currency} ${value.toFixed(2)}`;
  }
};

export const formatSubscriptionDateTime = (value?: string): string => {
  if(!value){
    return "Not provided";
  }
  const parseDate = dayjs(value);
  return parseDate.isValid() ? parseDate.format("MM/DD/YYYY") : "Not provided";
};

export const formatStatusLabel = (value?: string): string => {
  if(!value){
    return "Unknown";
  }
  return value.charAt(0).toUpperCase() + value.slice(1);
};