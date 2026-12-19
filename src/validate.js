const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function isValidDateString(value) {
  if (typeof value !== 'string' || !DATE_REGEX.test(value)) {
    return false;
  }
  const [yearStr, monthStr, dayStr] = value.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  if (year < 1000 || month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }

  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function validateEvent(payload, { isPartial = false } = {}) {
  const errors = [];
  const sanitized = {};

  if (!isPartial || Object.prototype.hasOwnProperty.call(payload, 'title')) {
    if (payload.title === undefined || payload.title === null || payload.title === '') {
      errors.push('title is required');
    } else if (typeof payload.title !== 'string') {
      errors.push('title must be a string');
    } else if (payload.title.trim().length === 0) {
      errors.push('title cannot be empty');
    } else {
      sanitized.title = payload.title.trim();
    }
  }

  if (!isPartial || Object.prototype.hasOwnProperty.call(payload, 'city')) {
    if (payload.city === undefined || payload.city === null || payload.city === '') {
      errors.push('city is required');
    } else if (typeof payload.city !== 'string') {
      errors.push('city must be a string');
    } else if (payload.city.trim().length === 0) {
      errors.push('city cannot be empty');
    } else {
      sanitized.city = payload.city.trim();
    }
  }

  if (!isPartial || Object.prototype.hasOwnProperty.call(payload, 'date')) {
    if (payload.date === undefined || payload.date === null || payload.date === '') {
      errors.push('date is required');
    } else if (!isValidDateString(payload.date)) {
      errors.push('date must be a valid date in YYYY-MM-DD format');
    } else {
      sanitized.date = payload.date;
    }
  }

  if (Object.prototype.hasOwnProperty.call(payload, 'capacity') && payload.capacity !== undefined) {
    if (
      typeof payload.capacity !== 'number' ||
      !Number.isInteger(payload.capacity) ||
      payload.capacity <= 0
    ) {
      errors.push('capacity must be an integer greater than 0');
    } else {
      sanitized.capacity = payload.capacity;
    }
  }

  return { errors, sanitized };
}
