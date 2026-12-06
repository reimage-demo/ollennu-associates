import React, { useId } from "react";
import * as Select from "@radix-ui/react-select";

export default function StatusSelect({ label, value, options, onChange }) {
  const id = useId();
  return (
    <div className="status-field">
      <label htmlFor={id}>{label}</label>
      <Select.Root value={value} onValueChange={onChange}>
        <Select.Trigger id={id} className="status-trigger">
          <Select.Value />
          <Select.Icon asChild>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content className="status-menu" position="popper" sideOffset={5} collisionPadding={12}>
            <Select.Viewport>
              {options.map(option => (
                <Select.Item className="status-option" value={option} key={option}>
                  <Select.ItemText>{option}</Select.ItemText>
                  <Select.ItemIndicator aria-hidden="true">✓</Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}
