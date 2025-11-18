export const FormatPhoneNumber = (value: string) => {
  if (!value) return "+998 ";

  // Always ensure +998 prefix
  if (!value.startsWith("+998")) {
    // If user deleted the prefix, add it back
    if (!value.includes("+998")) {
      // Remove all non-digit characters
      let digits = value.replace(/\D/g, "");

      // If user entered 998 at the beginning, don't duplicate it
      if (digits.startsWith("998")) {
        digits = digits.substring(3);
      }

      value = "+998 " + digits;
    }
  }

  let phoneNumber = value.replace(/\D/g, "");

  if (phoneNumber.startsWith("998")) {
    phoneNumber = phoneNumber.substring(3);
  }

  // Format the remaining digits as 99 999 99 99
  const prefix = "+998 ";
  if (phoneNumber.length <= 2) {
    return prefix + phoneNumber;
  } else if (phoneNumber.length <= 5) {
    return (
      prefix + phoneNumber.substring(0, 2) + " " + phoneNumber.substring(2)
    );
  } else if (phoneNumber.length <= 7) {
    return (
      prefix +
      phoneNumber.substring(0, 2) +
      " " +
      phoneNumber.substring(2, 5) +
      " " +
      phoneNumber.substring(5)
    );
  } else {
    return (
      prefix +
      phoneNumber.substring(0, 2) +
      " " +
      phoneNumber.substring(2, 5) +
      " " +
      phoneNumber.substring(5, 7) +
      " " +
      phoneNumber.substring(7, 9)
    );
  }
};
