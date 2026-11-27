/**
 * DigitGold - Global Vector Icons
 * Clean SVG-based icons for all app screens
 */

import React from 'react';
import Svg, { Path, Circle, Rect, Polyline, Line, G, Defs, LinearGradient, Stop, Polygon } from 'react-native-svg';
import { colors } from '../designs/colors';
import type { IconName, IconProps } from '../types/components';

export type { IconName, IconProps };





export const Icon: React.FC<IconProps> = ({ name, size = 20, color = colors.slate[800] }) => {
  switch (name) {
    case 'home':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
          <Path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </Svg>
      );

    case 'goals':
    case 'target':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Circle cx="12" cy="12" r="9" />
          <Circle cx="12" cy="12" r="5" />
          <Circle cx="12" cy="12" r="1.5" fill={color} />
        </Svg>
      );

    case 'family':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
          <Circle cx="9" cy="7" r="4" />
          <Path d="M22 21v-2a4 4 0 00-3-3.87" />
          <Path d="M16 3.13a4 4 0 010 7.75" />
        </Svg>
      );

    case 'history':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'profile':
    case 'user':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.9}>
          <Circle cx="12" cy="7" r="4" strokeLinecap="round" />
          <Path d="M5.5 20.5a6.5 6.5 0 0 1 13 0" strokeLinecap="round" />
        </Svg>
      );

    case 'cart':
    case 'buy':
    case 'shoppingCart':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.9}>
          <Circle cx="9" cy="20" r="1.5" fill={color} strokeWidth={0} />
          <Circle cx="18" cy="20" r="1.5" fill={color} strokeWidth={0} />
          <Path
            d="M2 3h3.5l2.4 11.2a1.8 1.8 0 001.8 1.4h8.6a1.8 1.8 0 001.8-1.4L22 7H6.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );

    case 'plans':
    case 'calendarPlans':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
          <Rect x="3.5" y="4.5" width="17" height="16" rx="3" strokeLinecap="round" />
          <Path d="M8 2.5v3.5M16 2.5v3.5M3.5 9.5h17" strokeLinecap="round" />
          {/* Diamond Sparkle in Calendar Center */}
          <Path
            d="M12 12.8l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"
            fill={color}
            strokeWidth={0}
          />
        </Svg>
      );

    case 'orders':
    case 'package':
    case 'box':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.9}>
          {/* Isometric 3D Cube */}
          <Path
            d="M12 2.8l8.5 4.8v9.4L12 21.8l-8.5-4.8V7.6z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M12 12.3l8.5-4.7M12 12.3v9.5M12 12.3L3.5 7.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );

    case 'menu':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
          <Line x1="4" y1="6" x2="20" y2="6" />
          <Line x1="4" y1="12" x2="20" y2="12" />
          <Line x1="4" y1="18" x2="20" y2="18" />
        </Svg>
      );

    case 'barChart':
    case 'chart':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeLinecap="round">
          <Line x1="6" y1="20" x2="6" y2="14" strokeWidth={3} stroke={color} />
          <Line x1="12" y1="20" x2="12" y2="8" strokeWidth={3} stroke={color} />
          <Line x1="18" y1="20" x2="18" y2="4" strokeWidth={3} stroke={color} />
        </Svg>
      );

    case 'back':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.5}>
          <Path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'forward':
    case 'chevronRight':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2}>
          <Polyline points="9 18 15 12 9 6" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'chevronDown':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2}>
          <Polyline points="6 9 12 15 18 9" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'chevronUp':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2}>
          <Polyline points="18 15 12 9 6 15" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'plus':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.5}>
          <Path d="M12 5v14M5 12h14" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'minus':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.5}>
          <Path d="M5 12h14" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'bell':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'trendingUp':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.5}>
          <Path d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'calendar':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <Path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'rupee':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M6 3h12M6 8h12M6 13l7.5 8M6 8c4 0 6.5-1 6.5-2.5S10 3 6 3M6 13c5 0 8-1.5 8-3.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'shield':
    case 'lock':
      return (
        <Svg width={size} height={size} viewBox="0 0 20 20" fill={color}>
          <Path fillRule="evenodd" clipRule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944zM11 14a1 1 0 11-2 0 1 1 0 012 0zm0-7a1 1 0 100-2 1 1 0 000 2zm-3 3a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 01-1 1H9a1 1 0 01-1-1v-2z" />
        </Svg>
      );

    case 'check':
      return (
        <Svg width={size} height={size} viewBox="0 0 20 20" fill={color}>
          <Path fillRule="evenodd" clipRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
        </Svg>
      );

    case 'checkCircle':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Circle cx="12" cy="12" r="10" />
          <Path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'settings':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
          <Path d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'ring':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
          <Path d="M12 2C11.5 2 11 2.3 10.8 2.7L9 5.5H6C5.4 5.5 5 5.9 5 6.5C5 7.1 5.4 7.5 6 7.5H6.3C6.1 8.3 6 9.1 6 10C6 13.9 8.7 17.1 12.3 17.8L12 18C10.3 18 9 19.3 9 21C9 21.6 9.4 22 10 22H14C14.6 22 15 21.6 15 21C15 19.3 13.7 18 12 18L11.7 17.8C15.3 17.1 18 13.9 18 10C18 9.1 17.9 8.3 17.7 7.5H18C18.6 7.5 19 7.1 19 6.5C19 5.9 18.6 5.5 18 5.5H15L13.2 2.7C13 2.3 12.5 2 12 2ZM12 8C13.7 8 15 9.3 15 11C15 12.7 13.7 14 12 14C10.3 14 9 12.7 9 11C9 9.3 10.3 8 12 8Z" />
        </Svg>
      );

    case 'diya':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
          <Path d="M12 2c-.5 2-2 4-2 6 0 1.1.9 2 2 2s2-.9 2-2c0-2-1.5-4-2-6zM4 14c0 4.4 3.6 8 8 8s8-3.6 8-8H4z" />
        </Svg>
      );

    case 'education':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M22 10v6M2 10l10-5 10 5-10 5z" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M6 12v5c3 3 9 3 12 0v-5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'homeOutline':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" />
          <Polyline points="9 22 9 12 15 12 15 22" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'car':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M5 17h14M5 17a2 2 0 01-2-2V9a2 2 0 012-2h14a2 2 0 012 2v6a2 2 0 01-2 2M5 17a2 2 0 104 0M15 17a2 2 0 104 0" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'gift':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Polyline points="20 12 20 22 4 22 4 12" strokeLinecap="round" strokeLinejoin="round" />
          <Rect x="2" y="7" width="20" height="5" />
          <Line x1="12" y1="22" x2="12" y2="7" stroke={color} strokeWidth={2} />
          <Path d="M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'bank':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M3 21h18M3 10h18M5 10v11M9 10v11M15 10v11M19 10v11M12 3l9 5H3l9-5z" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'certificate':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Circle cx="12" cy="8" r="6" />
          <Path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'help':
    case 'info':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Circle cx="12" cy="12" r="10" />
          <Path d="M12 16v-4M12 8h.01" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'logout':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'sparkle':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
          <Path d="M12 2L9.5 8.5L3 11L8 15.5L7 22L12 18.5L17 22L16 15.5L21 11L14.5 8.5L12 2Z" />
        </Svg>
      );

    case 'more':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
          <Circle cx="12" cy="5" r="2" />
          <Circle cx="12" cy="12" r="2" />
          <Circle cx="12" cy="19" r="2" />
        </Svg>
      );

    case 'edit':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'goldBars':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
          <Path d="M4 18h16v3H4v-3z" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M6 18l2-5h8l2 5" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M7 13h10v-3H7v3z" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M9 10l1.5-4h3l1.5 4" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'document':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
          <Path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinecap="round" strokeLinejoin="round" />
          <Polyline points="14 2 14 8 20 8" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="16" y1="13" x2="8" y2="13" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="16" y1="17" x2="8" y2="17" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="10" y1="9" x2="8" y2="9" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'sun':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
          <Circle cx="12" cy="12" r="5" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="12" y1="1" x2="12" y2="3" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="12" y1="21" x2="12" y2="23" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="4.22" y1="4.22" x2="5.64" y2="5.64" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="18.36" y1="18.36" x2="19.78" y2="19.78" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="1" y1="12" x2="3" y2="12" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="21" y1="12" x2="23" y2="12" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="4.22" y1="19.78" x2="5.64" y2="18.36" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="18.36" y1="5.64" x2="19.78" y2="4.22" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'moon':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
          <Path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'phone':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <Path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </Svg>
      );

    case 'close':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <Line x1="18" y1="6" x2="6" y2="18" />
          <Line x1="6" y1="6" x2="18" y2="18" />
        </Svg>
      );

    case 'diamond':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <Path d="M6 3h12l4 7-10 11L2 10l4-7z" />
          <Polyline points="2,10 22,10" />
          <Polyline points="8,3 12,21 16,3" />
        </Svg>
      );

    case 'sync':
    case 'refresh':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M23 4v6h-6M1 20v-6h6" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'bolt':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
          <Path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </Svg>
      );

    case 'tune':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'repeat':
    case 'eventRepeat':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Polyline points="17 1 21 5 17 9" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M21 13v2a4 4 0 0 1-4 4H3" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'coin':
    case 'paid':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Circle cx="12" cy="12" r="9" />
          <Path d="M12 7v10M9 9h6a2 2 0 0 1 0 4H9" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'verified':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
          <Path d="M12 2l2.4 2.8 3.7-.3 1 3.5 3.3 1.8-1 3.6 1.7 3.3-2.8 2.4.3 3.7-3.5 1-1.8 3.3-3.6-1-3.3 1.7-2.4-2.8-3.7.3-1-3.5-3.3-1.8 1-3.6-1.7-3.3 2.8-2.4-.3-3.7 3.5-1 1.8-3.3 3.6 1 3.3-1.7z" />
          <Path d="M9 12l2 2 4-4" fill="none" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'arrowRight':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.5}>
          <Line x1="5" y1="12" x2="19" y2="12" strokeLinecap="round" strokeLinejoin="round" />
          <Polyline points="12 5 19 12 12 19" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'swap':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M7 16l-4-4 4-4M3 12h14M17 8l4 4-4 4M21 12H7" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'star':
    case 'stars':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
          <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </Svg>
      );

    case 'camera':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" />
          <Circle cx="12" cy="13" r="4" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'creditCard':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Rect x="2" y="5" width="20" height="14" rx="2" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="2" y1="10" x2="22" y2="10" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'upload':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeLinecap="round" strokeLinejoin="round" />
          <Polyline points="17 8 12 3 7 8" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="12" y1="3" x2="12" y2="15" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'fileText':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinecap="round" strokeLinejoin="round" />
          <Polyline points="14 2 14 8 20 8" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="16" y1="13" x2="8" y2="13" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="16" y1="17" x2="8" y2="17" strokeLinecap="round" strokeLinejoin="round" />
          <Polyline points="10 9 9 9 8 9" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'mail':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeLinecap="round" strokeLinejoin="round" />
          <Polyline points="22,6 12,13 2,6" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'eye':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" strokeLinecap="round" strokeLinejoin="round" />
          <Circle cx="12" cy="12" r="3" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    case 'eyeOff':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
          <Path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="1" y1="1" x2="23" y2="23" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );

    default:
      return null;
  }
};
