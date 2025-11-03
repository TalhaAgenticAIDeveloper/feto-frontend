export interface ApiError {
  message: string;
  detail?: string | any[];
  validationErrors?: any;
  status?: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  message: string;
}

export interface SignupRequest {
  name: string;
  father_name: string;
  email: string;
  password: string;
  date_of_birth: string;
}

export interface SignupResponse {
  message: string;
  user?: {
    id: string;
    email: string;
    first_name: string;
    last_name: string;
  };
}

export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface VerifyOtpResponse {
  message: string;
  access_token?: string;
  token_type?: string;
}

export interface PasswordResetRequest {
  email: string;
}

export interface PasswordResetResponse {
  message: string;
}

export interface PasswordResetConfirmRequest {
  email: string;
  otp: string;
  new_password: string;
}

export interface PasswordResetConfirmResponse {
  message: string;
}

// Individual Reading Types
export interface HeartRateReading {
  id: number;
  user_id: number;
  heartbeat: number;
  timestamp: string;
  fetal_heartrate_classification: string;
  fetal_heartrate_confidence: number;
  predicted_class: string;
}

export interface BloodPressureReading {
  id: number;
  user_id: number;
  blood_pressure: string;
  timestamp: string;
  bp_classification: string;
  bp_rule_based_classification: string;
  bp_confidence: number;
  predicted_class: string;
}

export interface AdultTemperatureReading {
  id: number;
  user_id: number;
  adult_temp: number;
  timestamp: string;
  adult_temp_classification: string;
  adult_temp_confidence: number;
  predicted_class: string;
}

export interface InfantTemperatureReading {
  id: number;
  user_id: number;
  infant_temp: number;
  infant_age_months?: number;
  timestamp: string;
  infant_temp_classification: string;
  infant_temp_confidence: number;
  predicted_class: string;
}

export interface AddReadingRequest {
  heartbeat: number;
  blood_pressure: string;
  adult_temp: number;
  infant_temp: number;
  infant_age_months?: number; // Optional - for infant temp prediction
}

export interface ReadingResponse {
  // Original fields
  id: number;
  user_id: number;
  // Individual readings will have null for fields that weren't recorded
  heartbeat: number | null;
  blood_pressure: string | null;
  adult_temp: number | null;
  infant_temp: number | null;
  infant_age_months?: number | null;
  timestamp: string; // ISO datetime

  // ML Classification Fields (optional for backward compatibility)
  adult_temp_classification?: string | null;
  adult_temp_confidence?: number | null; // 0.0 to 1.0

  bp_classification?: string | null;
  bp_rule_based_classification?: string | null;
  bp_confidence?: number | null; // 0.0 to 1.0

  fetal_heartrate_classification?: string | null;
  fetal_heartrate_confidence?: number | null; // 0.0 to 1.0

  infant_temp_classification?: string | null;
  infant_temp_confidence?: number | null; // 0.0 to 1.0

  // Overall Status (only in POST response)
  overall_status?: 'normal' | 'abnormal' | null;
  abnormal_indicators?: string[] | null;
}
