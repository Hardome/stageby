import { DesignSystemPage } from '@pages/design-system';

import styles from '../styles/index.css?raw';
import tokens from '../styles/tokens.css?raw';

export function CatalogPage() {
  return <DesignSystemPage tokens={tokens} styles={styles} />;
}
