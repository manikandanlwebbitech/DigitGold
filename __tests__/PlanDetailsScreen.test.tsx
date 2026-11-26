/**
 * Unit tests for Plan Details Feature
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { PlanDetailsScreen } from '../src/features/schemes';
import { SAVINGS_SCHEMES_LIST } from '../src/features/schemes/models/schemes.model';

describe('Plan Details Screen', () => {
  it('renders all elements matching reference UX/UI design', () => {
    let renderer: any;
    const onStartPlanMock = jest.fn();

    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <PlanDetailsScreen
          plan={SAVINGS_SCHEMES_LIST[0]}
          onBack={jest.fn()}
          onStartPlan={onStartPlanMock}
        />
      );
    });

    const treeStr = JSON.stringify(renderer.toJSON());

    // Header
    expect(treeStr).toContain('Plan Details');

    // Title & Subtitle & Description
    expect(treeStr).toContain('Plan 1 - Gold Ornaments');
    expect(treeStr).toContain('Save ₹7,240 in 2 months');
    expect(treeStr).toContain('A simple and smart plan to buy beautiful gold ornaments');

    // 3 Metrics
    expect(treeStr).toContain('Duration');
    expect(treeStr).toContain('2 Months');
    expect(treeStr).toContain('Monthly Savings');
    expect(treeStr).toContain('₹3,620');
    expect(treeStr).toContain('Total Value');
    expect(treeStr).toContain('₹7,240');

    // Highlights
    expect(treeStr).toContain('Plan Highlights');
    expect(treeStr).toContain('Guaranteed gold value');
    expect(treeStr).toContain('Flexible monthly payments');
    expect(treeStr).toContain('Track your progress anytime');

    // Gift Banner & CTA
    expect(treeStr).toContain('Perfect for your jewellery dreams!');
    expect(treeStr).toContain('Start This Plan');
  });

  it('triggers onStartPlan when CTA button is pressed', () => {
    let renderer: any;
    const onStartPlanMock = jest.fn();

    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <PlanDetailsScreen
          plan={SAVINGS_SCHEMES_LIST[0]}
          onBack={jest.fn()}
          onStartPlan={onStartPlanMock}
        />
      );
    });

    const ctaButton = renderer.root.findByProps({ accessibilityLabel: 'Start This Plan' });
    expect(ctaButton).toBeDefined();

    ReactTestRenderer.act(() => {
      ctaButton.props.onPress();
    });

    expect(onStartPlanMock).toHaveBeenCalled();
  });
});
