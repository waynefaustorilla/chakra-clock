import dayjs from "dayjs";
import type { Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

class TimeService {
  getCurrentTime(): Dayjs {
    return dayjs();
  }

  formatCurrentTime(format = "YYYY-MM-DD HH:mm:ss"): string {
    return this.getCurrentTime().format(format);
  }

  getTimestamp(): number {
    return this.getCurrentTime().unix();
  }

  getTimeInTimezone(tz: string, format = "YYYY-MM-DD HH:mm:ss"): string {
    return dayjs().tz(tz).format(format);
  }
}

export const timeService = new TimeService();