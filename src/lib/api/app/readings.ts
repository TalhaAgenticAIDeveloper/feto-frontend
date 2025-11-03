import { getApiClient } from '../config';
import {
  AddReadingRequest,
  ReadingResponse,
  HeartRateReading,
  BloodPressureReading,
  AdultTemperatureReading,
  InfantTemperatureReading,
} from '../types';

/**
 * Add a new health reading
 * @param data - Reading data including heartbeat, blood pressure, and temperatures
 * @returns Promise with the created reading
 */
export const addReading = async (data: AddReadingRequest): Promise<ReadingResponse> => {
  const apiClient = await getApiClient();
  const response = await apiClient.post<ReadingResponse>('/readings/', data);
  return response.data;
};

/**
 * Get all readings for the authenticated user
 * @returns Promise with array of readings sorted by most recent first
 */
export const getAllReadings = async (): Promise<ReadingResponse[]> => {
  const apiClient = await getApiClient();
  const response = await apiClient.get<ReadingResponse[]>('/readings/');
  return response.data;
};

// Individual Reading Endpoints

/**
 * Add a heart rate reading with ML prediction
 */
export const addHeartRate = async (data: { heartbeat: number }): Promise<HeartRateReading> => {
  const apiClient = await getApiClient();
  const response = await apiClient.post<HeartRateReading>('/readings/heartrate', data);
  return response.data;
};

/**
 * Add a blood pressure reading with ML prediction
 */
export const addBloodPressure = async (data: {
  blood_pressure: string;
}): Promise<BloodPressureReading> => {
  const apiClient = await getApiClient();
  const response = await apiClient.post<BloodPressureReading>('/readings/blood-pressure', data);
  return response.data;
};

/**
 * Add an adult temperature reading with ML prediction
 */
export const addAdultTemperature = async (data: {
  adult_temp: number;
}): Promise<AdultTemperatureReading> => {
  const apiClient = await getApiClient();
  const response = await apiClient.post<AdultTemperatureReading>(
    '/readings/adult-temperature',
    data
  );
  return response.data;
};

/**
 * Add an infant temperature reading with ML prediction
 */
export const addInfantTemperature = async (data: {
  infant_temp: number;
  infant_age_months?: number;
}): Promise<InfantTemperatureReading> => {
  const apiClient = await getApiClient();
  const response = await apiClient.post<InfantTemperatureReading>(
    '/readings/infant-temperature',
    data
  );
  return response.data;
};

// Fetch individual reading types

/**
 * Get heart rate readings
 */
export const getHeartRateReadings = async (): Promise<HeartRateReading[]> => {
  const apiClient = await getApiClient();
  const response = await apiClient.get<HeartRateReading[]>('/readings/heartrate');
  return response.data;
};

/**
 * Get blood pressure readings
 */
export const getBloodPressureReadings = async (): Promise<BloodPressureReading[]> => {
  const apiClient = await getApiClient();
  const response = await apiClient.get<BloodPressureReading[]>('/readings/blood-pressure');
  return response.data;
};

/**
 * Get adult temperature readings
 */
export const getAdultTemperatureReadings = async (): Promise<AdultTemperatureReading[]> => {
  const apiClient = await getApiClient();
  const response = await apiClient.get<AdultTemperatureReading[]>('/readings/adult-temperature');
  return response.data;
};

/**
 * Get infant temperature readings
 */
export const getInfantTemperatureReadings = async (): Promise<InfantTemperatureReading[]> => {
  const apiClient = await getApiClient();
  const response = await apiClient.get<InfantTemperatureReading[]>('/readings/infant-temperature');
  return response.data;
};
