/**
 * Health Metrics Utility Functions
 * Helper functions for displaying ML predictions and classifications
 */

/**
 * Format confidence score as percentage with descriptive label
 */
export const formatConfidence = (confidence?: number): string => {
  if (!confidence) return 'N/A';

  const percentage = (confidence * 100).toFixed(0);

  if (confidence >= 0.8) {
    return `${percentage}% (High)`;
  } else if (confidence >= 0.5) {
    return `${percentage}% (Moderate)`;
  } else {
    return `${percentage}% (Low)`;
  }
};

/**
 * Get confidence level as simple text
 */
export const getConfidenceLevel = (confidence?: number): 'High' | 'Moderate' | 'Low' | 'N/A' => {
  if (!confidence) return 'N/A';

  if (confidence >= 0.8) return 'High';
  if (confidence >= 0.5) return 'Moderate';
  return 'Low';
};

/**
 * Determine if a classification indicates a normal/healthy state
 */
export const isNormalClassification = (classification?: string): boolean => {
  if (!classification) return true; // Assume normal if no classification

  const classLower = classification.toLowerCase();

  // Only "Normal" is considered truly normal
  return classLower === 'normal';
};

/**
 * Get color for health metric status based on classification severity
 */
export const getStatusColor = (classification?: string): string => {
  if (!classification) return '#8B5CF6'; // Purple (default)

  const classLower = classification.toLowerCase();

  // Green/Normal: "Ideal BP", "Considered Normal"
  if (classLower === 'ideal bp' || classLower === 'considered normal') {
    return '#10B981'; // Green
  }

  // Yellow/Warning: "Low to Normal", "Normal to High", "Mild Hypertension (Stage 1)"
  if (
    classLower === 'low to normal' ||
    classLower === 'normal to high' ||
    classLower === 'mild hypertension (stage 1)'
  ) {
    return '#F59E0B'; // Orange/Yellow
  }

  // Red/Abnormal: "High BP", "High BP (Stage 2)", "High BP (Stage 3)", "ISH (Isolated Systolic Hypertension)", "Low BP"
  if (
    classLower === 'high bp' ||
    classLower === 'high bp (stage 2)' ||
    classLower === 'high bp (stage 3)' ||
    classLower === 'ish (isolated systolic hypertension)' ||
    classLower === 'low bp'
  ) {
    return '#EF4444'; // Red
  }

  // Temperature classifications (keeping existing logic)
  // Green/Normal: "Normal"
  if (classLower === 'normal') {
    return '#10B981'; // Green
  }

  // Yellow/Warning: "Low to Normal", "Slightly Feverish"
  if (classLower === 'slightly feverish') {
    return '#F59E0B'; // Orange/Yellow
  }

  // Red/Abnormal: "Fever", "Fever (Visit Doctor)", "Low Temperature", "Visit Doctor (Very Low Temperature)"
  if (
    classLower === 'fever' ||
    classLower === 'fever (visit doctor)' ||
    classLower === 'low temperature' ||
    classLower === 'visit doctor (very low temperature)'
  ) {
    return '#EF4444'; // Red
  }

  // Fallback for other classifications
  if (
    classLower.includes('fever') ||
    classLower.includes('high') ||
    classLower.includes('low') ||
    classLower.includes('visit doctor') ||
    classLower.includes('hypothermia')
  ) {
    return '#EF4444'; // Red
  }

  // Default to green for any unrecognized normal classifications
  if (
    classLower.includes('normal') ||
    classLower.includes('healthy') ||
    classLower.includes('ideal')
  ) {
    return '#10B981'; // Green
  }

  return '#8B5CF6'; // Purple (default)
};

/**
 * Get background color (lighter version) for status badges
 */
export const getStatusBackgroundColor = (classification?: string): string => {
  if (!classification) return 'rgba(139, 92, 246, 0.1)';

  const classLower = classification.toLowerCase();

  // Green/Normal: "Ideal BP", "Considered Normal"
  if (classLower === 'ideal bp' || classLower === 'considered normal') {
    return 'rgba(16, 185, 129, 0.1)'; // Green bg
  }

  // Yellow/Warning: "Low to Normal", "Normal to High", "Mild Hypertension (Stage 1)"
  if (
    classLower === 'low to normal' ||
    classLower === 'normal to high' ||
    classLower === 'mild hypertension (stage 1)'
  ) {
    return 'rgba(245, 158, 11, 0.1)'; // Orange/Yellow bg
  }

  // Red/Abnormal: "High BP", "High BP (Stage 2)", "High BP (Stage 3)", "ISH (Isolated Systolic Hypertension)", "Low BP"
  if (
    classLower === 'high bp' ||
    classLower === 'high bp (stage 2)' ||
    classLower === 'high bp (stage 3)' ||
    classLower === 'ish (isolated systolic hypertension)' ||
    classLower === 'low bp'
  ) {
    return 'rgba(239, 68, 68, 0.1)'; // Red bg
  }

  // Temperature classifications (keeping existing logic)
  // Green/Normal: "Normal"
  if (classLower === 'normal') {
    return 'rgba(16, 185, 129, 0.1)'; // Green bg
  }

  // Yellow/Warning: "Slightly Feverish"
  if (classLower === 'slightly feverish') {
    return 'rgba(245, 158, 11, 0.1)'; // Orange/Yellow bg
  }

  // Red/Abnormal: "Fever", "Fever (Visit Doctor)", "Low Temperature", "Visit Doctor (Very Low Temperature)"
  if (
    classLower === 'fever' ||
    classLower === 'fever (visit doctor)' ||
    classLower === 'low temperature' ||
    classLower === 'visit doctor (very low temperature)'
  ) {
    return 'rgba(239, 68, 68, 0.1)'; // Red bg
  }

  // Fallback for other classifications
  if (
    classLower.includes('fever') ||
    classLower.includes('high') ||
    classLower.includes('low') ||
    classLower.includes('visit doctor') ||
    classLower.includes('hypothermia')
  ) {
    return 'rgba(239, 68, 68, 0.1)'; // Red bg
  }

  // Default to green for any unrecognized normal classifications
  if (
    classLower.includes('normal') ||
    classLower.includes('healthy') ||
    classLower.includes('ideal')
  ) {
    return 'rgba(16, 185, 129, 0.1)'; // Green bg
  }

  return 'rgba(139, 92, 246, 0.1)'; // Purple bg (default)
};

/**
 * Get emoji for health metric type
 */
export const getMetricEmoji = (type: 'adult_temp' | 'infant_temp' | 'bp' | 'heartrate'): string => {
  const emojiMap = {
    adult_temp: '🌡️',
    infant_temp: '👶',
    bp: '💓',
    heartrate: '❤️',
  };
  return emojiMap[type];
};

/**
 * Get display name for health metric
 */
export const getMetricName = (type: 'adult_temp' | 'infant_temp' | 'bp' | 'heartrate'): string => {
  const nameMap = {
    adult_temp: 'Adult Temperature',
    infant_temp: 'Infant Temperature',
    bp: 'Blood Pressure',
    heartrate: 'Fetal Heart Rate',
  };
  return nameMap[type];
};

/**
 * Get status icon/emoji based on classification
 */
export const getStatusIcon = (classification?: string): string => {
  if (!classification) return '📊';

  if (isNormalClassification(classification)) {
    return '✅';
  } else {
    return '⚠️';
  }
};

/**
 * Format overall status for display
 */
export const formatOverallStatus = (
  status?: 'normal' | 'abnormal'
): {
  text: string;
  emoji: string;
  color: string;
  backgroundColor: string;
} => {
  if (status === 'normal') {
    return {
      text: 'All Normal',
      emoji: '✅',
      color: '#10B981',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
    };
  } else if (status === 'abnormal') {
    return {
      text: 'Attention Required',
      emoji: '⚠️',
      color: '#EF4444',
      backgroundColor: 'rgba(239, 68, 68, 0.1)',
    };
  }

  // No status available (old data)
  return {
    text: 'No Analysis',
    emoji: '📊',
    color: '#8B5CF6',
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
  };
};

/**
 * Get severity level for sorting/filtering
 * 0 = Normal (Green), 1 = Warning (Yellow), 2 = Abnormal (Red)
 */
export const getSeverityLevel = (classification?: string): number => {
  if (!classification) return 0;

  const classLower = classification.toLowerCase();

  // Green/Normal: "Ideal BP", "Considered Normal" = Level 0
  if (classLower === 'ideal bp' || classLower === 'considered normal') {
    return 0;
  }

  // Yellow/Warning: "Low to Normal", "Normal to High", "Mild Hypertension (Stage 1)" = Level 1
  if (
    classLower === 'low to normal' ||
    classLower === 'normal to high' ||
    classLower === 'mild hypertension (stage 1)'
  ) {
    return 1;
  }

  // Red/Abnormal: "High BP", "High BP (Stage 2)", "High BP (Stage 3)", "ISH (Isolated Systolic Hypertension)", "Low BP" = Level 2
  if (
    classLower === 'high bp' ||
    classLower === 'high bp (stage 2)' ||
    classLower === 'high bp (stage 3)' ||
    classLower === 'ish (isolated systolic hypertension)' ||
    classLower === 'low bp'
  ) {
    return 2;
  }

  // Temperature classifications (keeping existing logic)
  // Green/Normal: "Normal" = Level 0
  if (classLower === 'normal') {
    return 0;
  }

  // Yellow/Warning: "Slightly Feverish" = Level 1
  if (classLower === 'slightly feverish') {
    return 1;
  }

  // Red/Abnormal: "Fever", "Fever (Visit Doctor)", "Low Temperature", "Visit Doctor (Very Low Temperature)" = Level 2
  if (
    classLower === 'fever' ||
    classLower === 'fever (visit doctor)' ||
    classLower === 'low temperature' ||
    classLower === 'visit doctor (very low temperature)'
  ) {
    return 2;
  }

  // Fallback for other classifications
  if (
    classLower.includes('fever') ||
    classLower.includes('high') ||
    classLower.includes('low') ||
    classLower.includes('visit doctor') ||
    classLower.includes('hypothermia')
  ) {
    return 2; // Severe
  }

  // Default to normal for any unrecognized classifications
  if (
    classLower.includes('normal') ||
    classLower.includes('healthy') ||
    classLower.includes('ideal')
  ) {
    return 0;
  }

  return 0; // Default to normal
};
