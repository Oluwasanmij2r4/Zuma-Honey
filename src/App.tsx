/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HeroCover } from "./components/HeroCover";
import { HeroSection } from "./components/HeroSection";
import { ForestSection } from "./components/ForestSection";

export default function App() {
  return (
    <main className="w-full overflow-x-clip">
      <HeroCover>
        <HeroSection />
      </HeroCover>
      <ForestSection />
    </main>
  );
}
