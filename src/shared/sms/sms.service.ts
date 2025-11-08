import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import * as qs from 'querystring';

@Injectable()
export class SmsService {
  private readonly logger = new Logger(SmsService.name);

  async sendSms(number: string, message: string) {
    if (!number) return;
    const url = process.env.SMS_API_URL;
    const apiKey = process.env.SMS_API_KEY;
    try {
      const payload = {
        api_key: apiKey,
        type: 'text',
        to: number,
        message
      };
      const resp = await axios.post(url as string, qs.stringify(payload), {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      });
      this.logger.log(`SMS sent: ${number} -> ${resp.status}`);
    } catch (e) {
      this.logger.error('SMS send failed', e as any);
    }
  }
}
