import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { GoldBarDropIllustration } from '../src/features/auth';

describe('GoldBarDropIllustration Component', () => {
  it('renders realistic 24K gold bullion bars with hallmarks and metallic gradients', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(<GoldBarDropIllustration size={130} />);
    });

    const tree = renderer.toJSON();
    expect(tree).toBeDefined();

    const jsonStr = JSON.stringify(tree);
    // Verifies realistic minted bullion bars with surface gradients and debossed hallmarks
    expect(jsonStr).toContain('surfaceGrad');
    expect(jsonStr).toContain('frontBevel');
    expect(jsonStr).toContain('999.9');
    expect(jsonStr).toContain('FINE GOLD');
    expect(jsonStr).toContain('24K');
  });

  it('accepts isFocused prop without errors', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(<GoldBarDropIllustration size={130} isFocused={true} />);
    });

    expect(renderer.toJSON()).toBeDefined();
  });
});
