import React from 'react';
import PropTypes from 'prop-types';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';

const CustomSelect = ({ label, value, onChange, options, required = false, fullWidth = true }) => {
  // Handle undefined or null label
  const safeLabel = label || 'select';
  const labelId = `${safeLabel.replace(/\s+/g, '-').toLowerCase()}-label`;
  const selectId = `${safeLabel.replace(/\s+/g, '-').toLowerCase()}`;
  
  return (
    <FormControl fullWidth={fullWidth}>
      <InputLabel id={labelId}>{safeLabel}</InputLabel>
      <Select
        labelId={labelId}
        id={selectId}
        value={value}
        label={safeLabel}
        onChange={onChange}
        required={required}
        sx={{ borderRadius: 2 }}
        MenuProps={{
          PaperProps: {
            sx: {
              zIndex: 1300,
              maxHeight: 250,
              '& .MuiMenuItem-root': {
                py: 1.5,
                fontSize: '0.95rem',
                '&:hover': {
                  backgroundColor: '#f1f5f9',
                },
                '&.Mui-selected': {
                  backgroundColor: '#e0e7ff',
                  '&:hover': {
                    backgroundColor: '#c7d2fe',
                  }
                }
              }
            }
          }
        }}
      >
        {(options || []).map((option, index) => (
          <MenuItem 
            key={index} 
            value={option.value} 
            sx={{ 
              py: 1.5,
              color: option.color || 'inherit',
              fontWeight: option.fontWeight || 'normal'
            }}
          >
            {option.icon && <span style={{ marginRight: '8px' }}>{option.icon}</span>}
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

CustomSelect.propTypes = {
  label: PropTypes.string,
  value: PropTypes.any,
  onChange: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(PropTypes.shape({
    value: PropTypes.any.isRequired,
    label: PropTypes.string.isRequired,
    icon: PropTypes.node,
    color: PropTypes.string,
    fontWeight: PropTypes.string
  })),
  required: PropTypes.bool,
  fullWidth: PropTypes.bool
};

export default CustomSelect;