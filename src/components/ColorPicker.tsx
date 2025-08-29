// src/components/ColorPicker.tsx
'use client';

import { TaskColor, TASK_COLORS } from '@/types/task';

interface ColorPickerProps {
  selectedColor: TaskColor;
  onColorChange: (color: TaskColor) => void;
}

export default function ColorPicker({ selectedColor, onColorChange }: ColorPickerProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-white">
        Color
      </label>
      <div className="flex flex-wrap gap-3">
        {TASK_COLORS.map((color) => (
          <button
            key={color}
            type="button"
            className={`w-8 h-8 rounded-full color-picker-${color} border-2 transition-all ${
              selectedColor === color 
                ? 'border-white scale-110' 
                : 'border-transparent hover:border-gray-400'
            }`}
            onClick={() => onColorChange(color)}
            aria-label={`Select ${color} color`}
          />
        ))}
      </div>
    </div>
  );
}