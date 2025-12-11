import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getRiskLevelColor(riskLevel: string) {
  switch (riskLevel) {
    case 'low':
      return 'text-success-600 bg-success-50 border-success-200';
    case 'medium':
      return 'text-warning-600 bg-warning-50 border-warning-200';
    case 'high':
      return 'text-orange-600 bg-orange-50 border-orange-200';
    case 'critical':
      return 'text-danger-600 bg-danger-50 border-danger-200';
    default:
      return 'text-gray-600 bg-gray-50 border-gray-200';
  }
}

export function getThresholdStatus(value: number, min: number, max: number) {
  if (value < min) return 'below';
  if (value > max) return 'above';
  return 'normal';
}

export function getThresholdColor(status: string) {
  switch (status) {
    case 'below':
      return 'text-blue-600 bg-blue-50 border-blue-200';
    case 'above':
      return 'text-danger-600 bg-danger-50 border-danger-200';
    default:
      return 'text-success-600 bg-success-50 border-success-200';
  }
} 