import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { useEmergencyContacts } from '../../contexts/EmergencyContactsContext';
import {
  addHeartRate,
  addBloodPressure,
  addAdultTemperature,
  addInfantTemperature,
  ReadingResponse,
  HeartRateReading,
  BloodPressureReading,
  AdultTemperatureReading,
  InfantTemperatureReading,
} from '../../lib/api';
import {
  HeartRateModal,
  BloodPressureModal,
  TemperatureOptionsModal,
  AdultTemperatureModal,
  InfantTemperatureModal,
  ResultsModal,
  HeartRateResultModal,
  BloodPressureResultModal,
  AdultTemperatureResultModal,
  InfantTemperatureResultModal,
  EmergencyContactPopup,
} from '@/components';

type ModalType =
  | 'heartRate'
  | 'bloodPressure'
  | 'temperatureOptions'
  | 'adultTemp'
  | 'infantTemp'
  | 'heartRateResult'
  | 'bloodPressureResult'
  | 'adultTempResult'
  | 'infantTempResult'
  | null;

const Home = () => {
  const { theme: Theme } = useTheme();
  const { user } = useAuth();
  const { contacts: emergencyContacts } = useEmergencyContacts();
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [feverAdult, setFeverAdult] = useState('');
  const [feverChild, setFeverChild] = useState('');
  const [heartbeat, setHeartbeat] = useState('');
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [infantAgeMonths, setInfantAgeMonths] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [latestReading, setLatestReading] = useState<ReadingResponse | null>(null);
  const [showResultModal, setShowResultModal] = useState(false);

  // Emergency contact popup state
  const [showEmergencyPopup, setShowEmergencyPopup] = useState(false);
  const [abnormalReading, setAbnormalReading] = useState<any>(null);

  // Individual reading results
  const [heartRateResult, setHeartRateResult] = useState<HeartRateReading | null>(null);
  const [bloodPressureResult, setBloodPressureResult] = useState<BloodPressureReading | null>(null);
  const [adultTempResult, setAdultTempResult] = useState<AdultTemperatureReading | null>(null);
  const [infantTempResult, setInfantTempResult] = useState<InfantTemperatureReading | null>(null);

  // Check for abnormal readings - trigger emergency popup for fever, severe temperature issues, and red BP classifications
  const checkForAbnormalReading = (reading: any) => {
    // Check temperature classifications for fever and severe temperature issues
    const tempClassifications = [
      reading.adult_temp_classification,
      reading.infant_temp_classification,
    ].filter(Boolean); // Remove undefined/null values

    // Check blood pressure classification for red/abnormal classifications
    const bpClassification = reading.bp_classification;

    // Show emergency popup for:
    // 1. Fever and severe temperature classifications
    // 2. Red blood pressure classifications
    const hasSevereTemp = tempClassifications.some(
      (classification) =>
        classification &&
        (classification.toLowerCase().includes('fever') ||
          classification.toLowerCase() === 'low temperature' ||
          classification.toLowerCase() === 'visit doctor (very low temperature)')
    );

    const hasSevereBP =
      bpClassification &&
      (bpClassification.toLowerCase() === 'high bp' ||
        bpClassification.toLowerCase() === 'high bp (stage 2)' ||
        bpClassification.toLowerCase() === 'high bp (stage 3)' ||
        bpClassification.toLowerCase() === 'ish (isolated systolic hypertension)' ||
        bpClassification.toLowerCase() === 'low bp');

    return hasSevereTemp || hasSevereBP;
  };

  // Individual reading handlers
  const handleHeartRateSubmit = async () => {
    try {
      if (!heartbeat) {
        Alert.alert('Validation Error', 'Please enter heart rate');
        return;
      }
      const heart = parseFloat(heartbeat);
      if (isNaN(heart) || heart <= 0) {
        Alert.alert('Validation Error', 'Please enter a valid heart rate');
        return;
      }

      setIsLoading(true);
      const response = await addHeartRate({ heartbeat: heart });
      setHeartRateResult(response);
      setActiveModal('heartRateResult');
      setHeartbeat('');

      // Check for abnormal readings and show emergency popup if needed
      if (checkForAbnormalReading(response)) {
        setAbnormalReading(response);
        setShowEmergencyPopup(true);
      }
    } catch (error: any) {
      console.error('Error saving heart rate:', error);
      Alert.alert('Error', error.response?.data?.detail || 'Failed to save heart rate');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBloodPressureSubmit = async () => {
    try {
      if (!systolic || !diastolic) {
        Alert.alert('Validation Error', 'Please enter both systolic and diastolic values');
        return;
      }
      const sys = parseFloat(systolic);
      const dia = parseFloat(diastolic);
      if (isNaN(sys) || isNaN(dia)) {
        Alert.alert('Validation Error', 'Please enter valid blood pressure values');
        return;
      }

      setIsLoading(true);
      const response = await addBloodPressure({ blood_pressure: `${sys}/${dia}` });
      setBloodPressureResult(response);
      setActiveModal('bloodPressureResult');
      setSystolic('');
      setDiastolic('');

      // Check for abnormal readings and show emergency popup if needed
      if (checkForAbnormalReading(response)) {
        setAbnormalReading(response);
        setShowEmergencyPopup(true);
      }
    } catch (error: any) {
      console.error('Error saving blood pressure:', error);
      Alert.alert('Error', error.response?.data?.detail || 'Failed to save blood pressure');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdultTempSubmit = async () => {
    try {
      if (!feverAdult) {
        Alert.alert('Validation Error', 'Please enter adult temperature');
        return;
      }
      const temp = parseFloat(feverAdult);
      if (isNaN(temp)) {
        Alert.alert('Validation Error', 'Please enter a valid temperature');
        return;
      }

      setIsLoading(true);
      const response = await addAdultTemperature({ adult_temp: temp });
      setAdultTempResult(response);
      setActiveModal('adultTempResult');
      setFeverAdult('');

      // Check for abnormal readings and show emergency popup if needed
      if (checkForAbnormalReading(response)) {
        setAbnormalReading(response);
        setShowEmergencyPopup(true);
      }
    } catch (error: any) {
      console.error('Error saving adult temperature:', error);
      Alert.alert('Error', error.response?.data?.detail || 'Failed to save adult temperature');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInfantTempSubmit = async () => {
    try {
      if (!feverChild) {
        Alert.alert('Validation Error', 'Please enter infant temperature');
        return;
      }
      const temp = parseFloat(feverChild);
      if (isNaN(temp)) {
        Alert.alert('Validation Error', 'Please enter a valid temperature');
        return;
      }

      const ageMonths = infantAgeMonths ? parseFloat(infantAgeMonths) : undefined;
      if (ageMonths !== undefined && (isNaN(ageMonths) || ageMonths < 0)) {
        Alert.alert('Validation Error', 'Please enter a valid age in months');
        return;
      }

      setIsLoading(true);
      const response = await addInfantTemperature({
        infant_temp: temp,
        infant_age_months: ageMonths,
      });
      setInfantTempResult(response);
      setActiveModal('infantTempResult');
      setFeverChild('');
      setInfantAgeMonths('');

      // Check for abnormal readings and show emergency popup if needed
      if (checkForAbnormalReading(response)) {
        setAbnormalReading(response);
        setShowEmergencyPopup(true);
      }
    } catch (error: any) {
      console.error('Error saving infant temperature:', error);
      Alert.alert('Error', error.response?.data?.detail || 'Failed to save infant temperature');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ backgroundColor: Theme.colors.background }}>
      <ScrollView
        className="flex-1 px-6 pt-12"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 20 }}>
        {/* Header */}
        <View className="mb-8">
          <Text className="text-3xl font-bold" style={{ color: Theme.colors.text.secondary }}>
            FetoTrack
          </Text>
          <Text
            className="mt-2 text-base"
            style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
            Monitor your vital signs
          </Text>
        </View>

        {/* Quick Action Cards */}
        <View className="mb-6 gap-4">
          {/* Heart Rate Card */}
          <TouchableOpacity
            onPress={() => setActiveModal('heartRate')}
            className="rounded-3xl p-6"
            style={{
              backgroundColor: Theme.colors.input,
              ...Theme.shadows.medium,
            }}>
            <View className="flex-row items-center">
              <View
                className="mr-4 h-16 w-16 items-center justify-center rounded-full"
                style={{ backgroundColor: '#EF4444' + '20' }}>
                <Text className="text-3xl">❤️</Text>
              </View>
              <View className="flex-1">
                <Text className="text-xl font-bold" style={{ color: Theme.colors.text.secondary }}>
                  Heart Rate
                </Text>
                <Text
                  className="mt-1 text-sm"
                  style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
                  Tap to record
                </Text>
              </View>
              <Text
                className="text-2xl"
                style={{ color: Theme.colors.text.secondary, opacity: 0.3 }}>
                →
              </Text>
            </View>
          </TouchableOpacity>

          {/* Blood Pressure Card */}
          <TouchableOpacity
            onPress={() => setActiveModal('bloodPressure')}
            className="rounded-3xl p-6"
            style={{
              backgroundColor: Theme.colors.input,
              ...Theme.shadows.medium,
            }}>
            <View className="flex-row items-center">
              <View
                className="mr-4 h-16 w-16 items-center justify-center rounded-full"
                style={{ backgroundColor: '#F59E0B' + '20' }}>
                <Text className="text-3xl">💓</Text>
              </View>
              <View className="flex-1">
                <Text className="text-xl font-bold" style={{ color: Theme.colors.text.secondary }}>
                  Blood Pressure
                </Text>
                <Text
                  className="mt-1 text-sm"
                  style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
                  Tap to record
                </Text>
              </View>
              <Text
                className="text-2xl"
                style={{ color: Theme.colors.text.secondary, opacity: 0.3 }}>
                →
              </Text>
            </View>
          </TouchableOpacity>

          {/* Temperature Card */}
          <TouchableOpacity
            onPress={() => setActiveModal('temperatureOptions')}
            className="rounded-3xl p-6"
            style={{
              backgroundColor: Theme.colors.input,
              ...Theme.shadows.medium,
            }}>
            <View className="flex-row items-center">
              <View
                className="mr-4 h-16 w-16 items-center justify-center rounded-full"
                style={{ backgroundColor: '#8B5CF6' + '20' }}>
                <Text className="text-3xl">🌡️</Text>
              </View>
              <View className="flex-1">
                <Text className="text-xl font-bold" style={{ color: Theme.colors.text.secondary }}>
                  Temperature
                </Text>
                <Text
                  className="mt-1 text-sm"
                  style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
                  Tap to record
                </Text>
              </View>
              <Text
                className="text-2xl"
                style={{ color: Theme.colors.text.secondary, opacity: 0.3 }}>
                →
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Heart Rate Input Modal */}
      <HeartRateModal
        visible={activeModal === 'heartRate'}
        onClose={() => setActiveModal(null)}
        heartbeat={heartbeat}
        setHeartbeat={setHeartbeat}
        onSubmit={handleHeartRateSubmit}
        isLoading={isLoading}
      />

      {/* Blood Pressure Input Modal */}
      <BloodPressureModal
        visible={activeModal === 'bloodPressure'}
        onClose={() => setActiveModal(null)}
        systolic={systolic}
        setSystolic={setSystolic}
        diastolic={diastolic}
        setDiastolic={setDiastolic}
        onSubmit={handleBloodPressureSubmit}
        isLoading={isLoading}
      />

      {/* Temperature Options Modal */}
      <TemperatureOptionsModal
        visible={activeModal === 'temperatureOptions'}
        onClose={() => setActiveModal(null)}
        onSelectAdult={() => setActiveModal('adultTemp')}
        onSelectInfant={() => setActiveModal('infantTemp')}
      />

      {/* Adult Temperature Input Modal */}
      <AdultTemperatureModal
        visible={activeModal === 'adultTemp'}
        onClose={() => setActiveModal(null)}
        feverAdult={feverAdult}
        setFeverAdult={setFeverAdult}
        onSubmit={handleAdultTempSubmit}
        isLoading={isLoading}
      />

      {/* Infant Temperature Input Modal */}
      <InfantTemperatureModal
        visible={activeModal === 'infantTemp'}
        onClose={() => setActiveModal(null)}
        feverChild={feverChild}
        setFeverChild={setFeverChild}
        infantAgeMonths={infantAgeMonths}
        setInfantAgeMonths={setInfantAgeMonths}
        onSubmit={handleInfantTempSubmit}
        isLoading={isLoading}
      />

      {/* Results Modal */}
      <ResultsModal
        visible={showResultModal}
        onClose={() => setShowResultModal(false)}
        latestReading={latestReading}
        emergencyContacts={emergencyContacts}
      />

      {/* Heart Rate Result Modal */}
      <HeartRateResultModal
        visible={activeModal === 'heartRateResult'}
        onClose={() => setActiveModal(null)}
        heartRateResult={heartRateResult}
      />

      {/* Blood Pressure Result Modal */}
      <BloodPressureResultModal
        visible={activeModal === 'bloodPressureResult'}
        onClose={() => setActiveModal(null)}
        bloodPressureResult={bloodPressureResult}
      />

      {/* Adult Temperature Result Modal */}
      <AdultTemperatureResultModal
        visible={activeModal === 'adultTempResult'}
        onClose={() => setActiveModal(null)}
        adultTempResult={adultTempResult}
      />

      {/* Infant Temperature Result Modal */}
      <InfantTemperatureResultModal
        visible={activeModal === 'infantTempResult'}
        onClose={() => setActiveModal(null)}
        infantTempResult={infantTempResult}
      />

      {/* Emergency Contact Popup */}
      <EmergencyContactPopup
        visible={showEmergencyPopup}
        onClose={() => setShowEmergencyPopup(false)}
        abnormalReading={abnormalReading}
        emergencyContacts={emergencyContacts}
      />
    </KeyboardAvoidingView>
  );
};

export default Home;
