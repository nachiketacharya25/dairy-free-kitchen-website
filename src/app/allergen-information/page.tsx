import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { LegalContact, LegalPage, Pending } from '@/components/legal/LegalPage';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { pageMeta } from '@/lib/seo';
import { activeCategories, menu } from '@/content/menu';
import { site, telUrl } from '@/content/site';

export const metadata = pageMeta({
  title: 'Allergen Information',
  description: `Allergen and dietary information for the ${site.name} menu: what is confirmed, and what to ask before ordering.`,
  path: '/allergen-information',
});

export default function Allergens() {
  return (
    <LegalPage
      path="/allergen-information"
      title="Allergen Information"
      intro={
        <div className="flex gap-4 rounded-2xl border-2 border-chili/40 bg-chili/5 p-5 text-base">
          <AlertTriangle className="mt-1 size-6 shrink-0 text-chili" aria-hidden />
          <div>
            <p className="font-semibold text-ink">Dairy-free does not mean allergen-free.</p>
            <p className="mt-2">
              Our food contains no dairy, but some dishes contain nuts and other common allergens, and we have not yet published how ingredients are separated in our kitchen. If you have a food allergy,{' '}
              <TrackedLink event="phone_click" params={{ source: 'allergen_page' }} href={telUrl} className="font-semibold text-green underline underline-offset-4">
                call {site.phoneDisplay}
              </TrackedLink>{' '}
              before ordering. We can&apos;t guarantee any dish is safe for a specific allergy.
            </p>
          </div>
        </div>
      }
      sections={[
        {
          id: 'confirmed',
          title: 'What we have confirmed',
          body: (
            <ul>
              <li>The menu is plant-based and dairy-free, as stated on our menu card.</li>
              <li>The Creamy Alfredo, Almond Milk Frappe, Mango Milkshake and Almond Fudgy Brownie contain almond (a tree nut).</li>
              <li>Our wraps and the Classic Arrabbiata are described by the kitchen as nut-free.</li>
              <li>Gluten-free, nut-free and refined-sugar-free versions of some dishes can be requested — see each dish.</li>
            </ul>
          ),
        },
        {
          id: 'by-dish',
          title: 'By dish',
          body: (
            <div className="overflow-x-auto">
              <table>
                <caption className="sr-only">Allergen information by dish</caption>
                <thead>
                  <tr>
                    <th scope="col">Dish</th>
                    <th scope="col">Declared allergens</th>
                    <th scope="col">Stated as</th>
                  </tr>
                </thead>
                <tbody>
                  {activeCategories.flatMap((c) =>
                    menu
                      .filter((m) => m.category === c.id)
                      .map((m) => {
                        const stated = [
                          m.dietaryTags.includes('nut-free') && 'Nut-free',
                          m.dietaryTags.includes('gluten-free-option') && 'Gluten-free option',
                        ].filter(Boolean);
                        return (
                          <tr key={m.id}>
                            <th scope="row" className="font-normal">
                              <Link href={`/menu/${m.id}`}>{m.name}</Link>
                            </th>
                            <td>{m.allergens ? m.allergens.join(', ') : <span className="text-muted">Not yet confirmed</span>}</td>
                            <td>{stated.length ? stated.join(', ') : '—'}</td>
                          </tr>
                        );
                      }),
                  )}
                </tbody>
              </table>
            </div>
          ),
        },
        {
          id: 'cross-contact',
          title: 'Cross-contact',
          body: <p><Pending>how allergens such as nuts, gluten, soy and sesame are handled and separated in the kitchen</Pending>. Until this is published, please treat every dish as possibly containing traces of any ingredient we use.</p>,
        },
        {
          id: 'ask',
          title: 'Before you order',
          body: (
            <ul>
              <li>Call or WhatsApp {site.phoneDisplay} and tell us about your allergy before ordering.</li>
              <li>Mention it again when you place the order, including on Zomato order notes.</li>
              <li>Recipes and suppliers can change; check each time, even for dishes you&apos;ve had before.</li>
            </ul>
          ),
        },
        { id: 'contact', title: 'Contact', body: <LegalContact /> },
      ]}
    />
  );
}
