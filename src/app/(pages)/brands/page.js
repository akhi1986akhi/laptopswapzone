import BrandsHeader from '@/components/brands/BrandsHeader';
import BrandGrid from '@/components/brands/BrandGrid';
import GradingConsistency from '@/components/brands/GradingConsistency';

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function BrandsPage() {
    return (
        <div className="bg-[#060810] min-h-screen">

            <BrandsHeader brandCount={6} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <BrandGrid />
            </div>

            <GradingConsistency />

        </div>
    );
}