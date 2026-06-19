import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { Logger } from '@shareable/logger';

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor(private readonly configService: ConfigService) {
    const port = this.configService.get<number>('smtp.port') ?? 465;
    const secure = this.configService.get<boolean>('smtp.secure') ?? true;

    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('smtp.host'),
      port,
      secure,
      auth: {
        user: this.configService.get<string>('smtp.user'),
        pass: this.configService.get<string>('smtp.password'),
      },
    });
  }

  async sendMail(options: {
    to: string;
    subject: string;
    html: string;
  }): Promise<void> {
    const fromName = this.configService.get<string>('smtp.fromName');
    const fromEmail = this.configService.get<string>('smtp.fromEmail');

    try {
      await this.transporter.sendMail({
        from: `"${fromName}" <${fromEmail}>`,
        to: options.to,
        subject: options.subject,
        html: options.html,
      });
      Logger.log(
        `Email sent to ${options.to} from ${fromEmail} with subject ${options.subject}`,
        'EmailService.sendMail',
      );
    } catch (error) {
      Logger.error(error?.message, error, 'EmailService.sendMail');
      throw error;
    }
  }
}
