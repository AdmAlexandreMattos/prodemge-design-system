/* eslint-disable */
/* tslint:disable */
/* auto-generated vue proxies */
import { defineContainer, type StencilVueComponent } from '@stencil/vue-output-target/runtime';

import type { JSX } from 'prodemge-ui';

import { defineCustomElement as defineMyComponent } from 'prodemge-ui/components/my-component.js';
import { defineCustomElement as defineUiButton } from 'prodemge-ui/components/ui-button.js';


export const MyComponent: StencilVueComponent<JSX.MyComponent> = /*@__PURE__*/ defineContainer<JSX.MyComponent>('my-component', defineMyComponent, [
  'first',
  'middle',
  'last'
]);


export const UiButton: StencilVueComponent<JSX.UiButton> = /*@__PURE__*/ defineContainer<JSX.UiButton>('ui-button', defineUiButton, [
  'appearance'
]);

