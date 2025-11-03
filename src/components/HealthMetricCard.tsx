import React from 'react';
import { View, Text } from 'react-native';
import { Theme } from '../constants/Theme';
import {
  getStatusColor,
  getStatusBackgroundColor,
  formatConfidence,
} from '../lib/utils/healthMetrics';

interface HealthMetricCardProps {
  emoji: string;
  title: string;
  value: string | number;
  unit?: string;
  classification?: string;
  confidence?: number;
}

/**
 * Reusable component for displaying health metrics with ML classifications
 */
export const HealthMetricCard: React.FC<HealthMetricCardProps> = ({
  emoji,
  title,
  value,
  unit,
  classification,
  confidence,
}) => {
  return (
    <View
      className="mb-4 rounded-3xl p-6"
      style={{
        backgroundColor: Theme.colors.panel,
        ...Theme.shadows.medium,
      }}>
      {/* Header */}
      <View className="mb-4 flex-row items-center">
        <View
          className="mr-3 h-12 w-12 items-center justify-center rounded-full"
          style={{ backgroundColor: Theme.colors.primary + '20' }}>
          <Text className="text-2xl">{emoji}</Text>
        </View>
        <View className="flex-1">
          <Text className="text-lg font-bold" style={{ color: Theme.colors.text.secondary }}>
            {title}
          </Text>
          {unit && (
            <Text className="text-sm" style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
              {unit}
            </Text>
          )}
        </View>
      </View>

      {/* Value */}
      <View className="mb-3">
        <Text className="text-3xl font-bold" style={{ color: Theme.colors.text.secondary }}>
          {value}
          {unit && (
            <Text className="text-lg" style={{ opacity: 0.6 }}>
              {' '}
              {unit}
            </Text>
          )}
        </Text>
      </View>

      {/* Classification Badge */}
      {classification && (
        <View
          className="rounded-xl p-3"
          style={{
            backgroundColor: getStatusBackgroundColor(classification),
            borderLeftWidth: 4,
            borderLeftColor: getStatusColor(classification),
          }}>
          <Text className="text-sm font-semibold" style={{ color: getStatusColor(classification) }}>
            {classification}
          </Text>
          {confidence !== undefined && (
            <Text
              className="mt-1 text-xs"
              style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
              Confidence: {formatConfidence(confidence)}
            </Text>
          )}
        </View>
      )}
    </View>
  );
};

export default HealthMetricCard;
