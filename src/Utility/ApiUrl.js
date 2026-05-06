/* eslint-disable prettier/prettier */
/* eslint-disable quotes */
/* eslint-disable prettier/prettier */
import {BaseUrl} from './BaseUrl';

export const LoginUrl = BaseUrl + '/login';
export const RegisterURL = BaseUrl + '/registration';
export const ForgetPassURL = BaseUrl + '/forgot-password';
export const ForgetPassResendOtpURL = BaseUrl + '/forgot-password-resend-otp';

export const OTPValidation = BaseUrl + '/forgot-password-otp-validation';
export const SetPassword = BaseUrl + '/forgot-password-set-password';
export const ResetPasswordURL = BaseUrl + '/changed-password';
export const OtpSendURL = BaseUrl + 'contact/verifyforgotpassword';

export const SearchBarcode = BaseUrl + 'products/fetch?user_id=18';
export const Profile = BaseUrl + '/Profile';
export const MobileVerify = BaseUrl + '/mobile-number-verification';
