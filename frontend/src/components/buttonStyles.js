import { Button } from '@mui/material';

export const RedButton = ({ children, ...props }) => (
  <Button
    {...props}
    sx={{
      backgroundColor: '#f00',
      color: 'white',
      marginLeft: '8px',
      marginRight: '8px',
      padding: '8px 16px',
      minWidth: '100px',
      '&:hover': {
        backgroundColor: '#eb7979',
        borderColor: '#f26767',
        boxShadow: 'none',
      },
      ...props.sx
    }}
  >
    {children}
  </Button>
);

export const BlackButton = ({ children, ...props }) => (
  <Button
    {...props}
    sx={{
      backgroundColor: '#000000',
      color: 'white',
      marginLeft: '4px',
      '&:hover': {
        backgroundColor: '#212020',
        borderColor: '#212020',
        boxShadow: 'none',
      },
      ...props.sx
    }}
  >
    {children}
  </Button>
);

export const DarkRedButton = ({ children, ...props }) => (
  <Button
    {...props}
    sx={{
      backgroundColor: '#650909',
      color: 'white',
      '&:hover': {
        backgroundColor: '#eb7979',
        borderColor: '#f26767',
        boxShadow: 'none',
      },
      ...props.sx
    }}
  >
    {children}
  </Button>
);

export const BlueButton = ({ children, ...props }) => (
  <Button
    {...props}
    sx={{
      backgroundColor: '#080a43',
      color: '#fff',
      marginLeft: '8px',
      marginRight: '8px',
      padding: '8px 16px',
      minWidth: '100px',
      '&:hover': {
        backgroundColor: '#0a1e82',
      },
      ...props.sx
    }}
  >
    {children}
  </Button>
);

export const PurpleButton = ({ children, ...props }) => (
  <Button
    {...props}
    sx={{
      backgroundColor: '#270843',
      color: '#fff',
      marginLeft: '8px',
      marginRight: '8px',
      padding: '8px 16px',
      minWidth: '100px',
      '&:hover': {
        backgroundColor: '#3f1068',
      },
      ...props.sx
    }}
  >
    {children}
  </Button>
);

export const LightPurpleButton = ({ children, ...props }) => (
  <Button
    {...props}
    sx={{
      backgroundColor: '#7f56da',
      color: '#fff',
      '&:hover': {
        backgroundColor: '#7a1ccb',
      },
      ...props.sx
    }}
  >
    {children}
  </Button>
);

export const GreenButton = ({ children, ...props }) => (
  <Button
    {...props}
    sx={{
      backgroundColor: '#133104',
      color: '#fff',
      '&:hover': {
        backgroundColor: '#266810',
      },
      ...props.sx
    }}
  >
    {children}
  </Button>
);

export const BrownButton = ({ children, ...props }) => (
  <Button
    {...props}
    sx={{
      backgroundColor: '#2c1006',
      color: 'white',
      '&:hover': {
        backgroundColor: '#40220c',
        borderColor: '#40220c',
        boxShadow: 'none',
      },
      ...props.sx
    }}
  >
    {children}
  </Button>
);

export const IndigoButton = ({ children, ...props }) => (
  <Button
    {...props}
    sx={{
      backgroundColor: '#2f2b80',
      color: 'white',
      '&:hover': {
        backgroundColor: '#534ea6',
        borderColor: '#473d90',
        boxShadow: 'none',
      },
      ...props.sx
    }}
  >
    {children}
  </Button>
);
