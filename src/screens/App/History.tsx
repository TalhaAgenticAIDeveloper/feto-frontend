import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  RefreshControl,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import {
  format,
  startOfDay,
  endOfDay,
  startOfMonth,
  endOfMonth,
  startOfYear,
  endOfYear,
  isWithinInterval,
} from 'date-fns';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import {
  getHeartRateReadings,
  getBloodPressureReadings,
  getAdultTemperatureReadings,
  getInfantTemperatureReadings,
} from '../../lib/api/app/readings';
import {
  HeartRateReading,
  BloodPressureReading,
  AdultTemperatureReading,
  InfantTemperatureReading,
} from '../../lib/api/types';
import { formatConfidence } from '../../lib/utils/healthMetrics';
import { getStatusColor, getStatusBackgroundColor } from '../../lib/utils/healthMetrics';

type ReadingType = 'heartrate' | 'bloodpressure' | 'adulttemp' | 'infanttemp';
type TimePeriod = 'day' | 'month' | 'year';

const History: React.FC = () => {
  const { theme } = useTheme();
  const { isAuthenticated } = useAuth();

  // State for readings data
  const [heartRateData, setHeartRateData] = useState<HeartRateReading[]>([]);
  const [bloodPressureData, setBloodPressureData] = useState<BloodPressureReading[]>([]);
  const [adultTempData, setAdultTempData] = useState<AdultTemperatureReading[]>([]);
  const [infantTempData, setInfantTempData] = useState<InfantTemperatureReading[]>([]);

  // UI state
  const [activeTab, setActiveTab] = useState<ReadingType>('heartrate');
  const [timePeriod, setTimePeriod] = useState<TimePeriod>('month');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch all readings data
  const fetchReadings = useCallback(async () => {
    if (!isAuthenticated) return;

    setLoading(true);
    setError(null);

    try {
      const [hrData, bpData, adultData, infantData] = await Promise.all([
        getHeartRateReadings(),
        getBloodPressureReadings(),
        getAdultTemperatureReadings(),
        getInfantTemperatureReadings(),
      ]);

      setHeartRateData(hrData);
      setBloodPressureData(bpData);
      setAdultTempData(adultData);
      setInfantTempData(infantData);
    } catch (err: any) {
      console.error('Error fetching readings:', err);
      setError(err.message || 'Failed to fetch readings');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  // Handle pull to refresh
  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await fetchReadings();
    } catch (error) {
      console.error('Error refreshing data:', error);
    } finally {
      setRefreshing(false);
    }
  }, [fetchReadings]);

  useEffect(() => {
    fetchReadings();
  }, [fetchReadings]);

  // Filter data based on time period and selected date
  const getFilteredData = useCallback((): {
    filtered: (
      | HeartRateReading
      | BloodPressureReading
      | AdultTemperatureReading
      | InfantTemperatureReading
    )[];
    valueKey: string;
    title: string;
    emoji: string;
  } => {
    let data: (
      | HeartRateReading
      | BloodPressureReading
      | AdultTemperatureReading
      | InfantTemperatureReading
    )[] = [];
    let valueKey: string = '';
    let title: string = '';
    let emoji: string = '';

    switch (activeTab) {
      case 'heartrate':
        data = heartRateData;
        valueKey = 'heartbeat';
        title = 'Fetal Heart Rate';
        emoji = '❤️';
        break;
      case 'bloodpressure':
        data = bloodPressureData;
        valueKey = 'blood_pressure';
        title = 'Blood Pressure';
        emoji = '💓';
        break;
      case 'adulttemp':
        data = adultTempData;
        valueKey = 'adult_temp';
        title = 'Adult Temperature';
        emoji = '🌡️';
        break;
      case 'infanttemp':
        data = infantTempData;
        valueKey = 'infant_temp';
        title = 'Infant Temperature';
        emoji = '👶';
        break;
    }

    // Filter by time period
    const now = new Date();
    let startDate: Date;
    let endDate: Date;

    switch (timePeriod) {
      case 'day':
        startDate = startOfDay(selectedDate);
        endDate = endOfDay(selectedDate);
        break;
      case 'month':
        startDate = startOfMonth(selectedDate);
        endDate = endOfMonth(selectedDate);
        break;
      case 'year':
        startDate = startOfYear(selectedDate);
        endDate = endOfYear(selectedDate);
        break;
      default:
        startDate = startOfMonth(now);
        endDate = endOfMonth(now);
    }

    const filtered = data.filter((item) => {
      const itemDate = new Date(item.timestamp);
      return isWithinInterval(itemDate, { start: startDate, end: endDate });
    });

    return { filtered, valueKey, title, emoji };
  }, [
    activeTab,
    timePeriod,
    selectedDate,
    heartRateData,
    bloodPressureData,
    adultTempData,
    infantTempData,
  ]);

  const { filtered: currentData, title, emoji } = getFilteredData();

  const renderReadingItem = ({ item }: { item: any }) => {
    let value = '';
    let classification = '';
    let confidence = 0;
    let predictedClass = '';

    switch (activeTab) {
      case 'heartrate':
        value = `${item.heartbeat} BPM`;
        classification = item.fetal_heartrate_classification;
        confidence = item.fetal_heartrate_confidence;
        predictedClass = item.predicted_class;
        break;
      case 'bloodpressure':
        value = item.blood_pressure;
        classification = item.bp_classification;
        confidence = item.bp_confidence;
        predictedClass = item.predicted_class;
        break;
      case 'adulttemp':
        value = `${item.adult_temp}°C`;
        classification = item.adult_temp_classification;
        confidence = item.adult_temp_confidence;
        predictedClass = item.predicted_class;
        break;
      case 'infanttemp':
        value = `${item.infant_temp}°C`;
        classification = item.infant_temp_classification;
        confidence = item.infant_temp_confidence;
        predictedClass = item.predicted_class;
        break;
    }

    return (
      <View
        className="mb-3 rounded-xl p-4"
        style={{
          backgroundColor: theme.colors.card,
          ...theme.shadows.small,
        }}>
        <View className="mb-2 flex-row items-center justify-between">
          <Text className="text-lg font-bold" style={{ color: theme.colors.text.secondary }}>
            {value}
          </Text>
          <View
            className="rounded-full px-2 py-1"
            style={{
              backgroundColor: getStatusBackgroundColor(predictedClass),
            }}>
            <Text
              className="text-xs font-semibold"
              style={{
                color: getStatusColor(predictedClass),
              }}>
              {predictedClass || 'Unknown'}
            </Text>
          </View>
        </View>

        <Text className="mb-2 text-sm" style={{ color: theme.colors.text.tertiary }}>
          {format(new Date(item.timestamp), 'MMM dd, yyyy HH:mm')}
        </Text>

        {classification && (
          <View className="flex-row items-center justify-between">
            <Text className="text-sm" style={{ color: theme.colors.text.secondary }}>
              {classification}
            </Text>
            {confidence !== undefined && (
              <Text className="text-xs" style={{ color: theme.colors.text.tertiary }}>
                {formatConfidence(confidence)}
              </Text>
            )}
          </View>
        )}
      </View>
    );
  };

  if (loading) {
    return (
      <View
        className="flex-1 items-center justify-center"
        style={{ backgroundColor: theme.colors.background }}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text className="mt-4 text-lg" style={{ color: theme.colors.text.secondary }}>
          Loading history...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View
        className="flex-1 items-center justify-center p-6"
        style={{ backgroundColor: theme.colors.background }}>
        <Text className="mb-4 text-center text-lg" style={{ color: theme.colors.status.error }}>
          {error}
        </Text>
        <TouchableOpacity
          className="rounded-xl px-6 py-3"
          style={{ backgroundColor: theme.colors.primary }}
          onPress={fetchReadings}>
          <Text className="font-semibold text-white">Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1" style={{ backgroundColor: theme.colors.background }}>
      {/* Header */}
      <View className="p-6 pb-4">
        <Text className="mb-2 text-2xl font-bold" style={{ color: theme.colors.text.secondary }}>
          Health History
        </Text>
        <Text className="text-base" style={{ color: theme.colors.text.tertiary }}>
          Track your health metrics over time
        </Text>
      </View>

      <ScrollView
        className="flex-1 px-6"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
          />
        }>
        {/* Tab Navigation */}
        <View
          className="mb-6 flex-row rounded-xl p-1"
          style={{ backgroundColor: theme.colors.panel }}>
          {[
            { key: 'heartrate' as ReadingType, label: 'Heart Rate', emoji: '❤️' },
            { key: 'bloodpressure' as ReadingType, label: 'Blood Pressure', emoji: '💓' },
            { key: 'adulttemp' as ReadingType, label: 'Adult Temp', emoji: '🌡️' },
            { key: 'infanttemp' as ReadingType, label: 'Infant Temp', emoji: '👶' },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.key}
              className="flex-1 items-center rounded-lg px-2 py-3"
              style={{
                backgroundColor: activeTab === tab.key ? theme.colors.primary : 'transparent',
              }}
              onPress={() => setActiveTab(tab.key)}>
              <Text className="mb-1 text-lg">{tab.emoji}</Text>
              <Text
                className="text-center text-xs font-semibold"
                style={{
                  color: activeTab === tab.key ? 'white' : theme.colors.text.secondary,
                }}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Time Period Filters */}
        <View className="mb-4 flex-row">
          {[
            { key: 'day' as TimePeriod, label: 'Day' },
            { key: 'month' as TimePeriod, label: 'Month' },
            { key: 'year' as TimePeriod, label: 'Year' },
          ].map((period) => (
            <TouchableOpacity
              key={period.key}
              className="mr-2 flex-1 rounded-lg px-4 py-2"
              style={{
                backgroundColor:
                  timePeriod === period.key ? theme.colors.primary : theme.colors.panel,
              }}
              onPress={() => setTimePeriod(period.key)}>
              <Text
                className="text-center font-semibold"
                style={{
                  color: timePeriod === period.key ? 'white' : theme.colors.text.secondary,
                }}>
                {period.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Date Picker */}
        <TouchableOpacity
          className="mb-6 rounded-xl px-4 py-3"
          style={{ backgroundColor: theme.colors.panel }}
          onPress={() => setShowDatePicker(true)}>
          <Text
            className="text-center font-semibold"
            style={{ color: theme.colors.text.secondary }}>
            {timePeriod === 'day'
              ? format(selectedDate, 'MMMM dd, yyyy')
              : timePeriod === 'month'
                ? format(selectedDate, 'MMMM yyyy')
                : format(selectedDate, 'yyyy')}
          </Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display="default"
            onChange={(event, date) => {
              setShowDatePicker(false);
              if (date) setSelectedDate(date);
            }}
          />
        )}

        {/* Readings List */}
        <View className="mb-6">
          <Text className="mb-4 text-lg font-bold" style={{ color: theme.colors.text.secondary }}>
            Recent Readings ({currentData.length})
          </Text>

          {currentData.length > 0 ? (
            <FlatList
              data={currentData.slice().reverse()} // Show newest first
              keyExtractor={(item) => item.id.toString()}
              renderItem={renderReadingItem}
              showsVerticalScrollIndicator={false}
              scrollEnabled={false}
            />
          ) : (
            <View
              className="items-center rounded-xl p-8"
              style={{ backgroundColor: theme.colors.panel }}>
              <Text className="mb-2 text-lg" style={{ color: theme.colors.text.tertiary }}>
                📝 No readings
              </Text>
              <Text className="text-center" style={{ color: theme.colors.text.tertiary }}>
                Start tracking your health metrics to see history here
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default History;
