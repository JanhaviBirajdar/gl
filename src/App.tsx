import { useMemo, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InstagramSection } from './components/InstagramSection';
import { InvestmentInsightsSection } from './components/InvestmentInsightsSection';
import { LegalModal, type LegalDocType } from './components/LegalModal';
import { LocationExplorerSection } from './components/LocationExplorerSection';
import { Navbar } from './components/Navbar';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import {
  PropertyListingsSection,
  type PropertyFilters,
} from './components/PropertyListingsSection';
import { WhyGokarnaSection } from './components/WhyGokarnaSection';
import {
  PROPERTY_LISTINGS,
  type PropertyListing,
  type PuneLocality,
} from './data/properties';

const INITIAL_FILTERS: PropertyFilters = {
  locality: 'all',
  budget: 'all',
  plotSize: 'all',
  propertyType: 'all',
};

function matchesBudget(priceInr: number, budget: string): boolean {
  switch (budget) {
    case 'under-50l':
      return priceInr < 5000000;
    case '50l-1cr':
      return priceInr >= 5000000 && priceInr <= 10000000;
    case '1cr-2.5cr':
      return priceInr > 10000000 && priceInr <= 25000000;
    case 'above-2.5cr':
      return priceInr > 25000000;
    default:
      return true;
  }
}

function matchesPlotSize(areaSqFt: number, sizeFilter: string): boolean {
  switch (sizeFilter) {
    case 'up-to-2500':
      return areaSqFt <= 2500;
    case '2500-5000':
      return areaSqFt > 2500 && areaSqFt <= 5000;
    case '5000-15000':
      return areaSqFt > 5000 && areaSqFt <= 15000;
    case '15000-plus':
      return areaSqFt > 15000;
    default:
      return true;
  }
}

export function App() {
  const [filters, setFilters] = useState<PropertyFilters>(INITIAL_FILTERS);
  const [selectedProperty, setSelectedProperty] =
    useState<PropertyListing | null>(null);
  const [siteVisitProperty, setSiteVisitProperty] =
    useState<PropertyListing | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const filteredListings = useMemo(() => {
    return PROPERTY_LISTINGS.filter((item) => {
      if (filters.locality !== 'all' && item.locality !== filters.locality) {
        return false;
      }
      if (
        filters.propertyType !== 'all' &&
        item.propertyType !== filters.propertyType
      ) {
        return false;
      }
      if (!matchesBudget(item.priceInr, filters.budget)) {
        return false;
      }
      if (!matchesPlotSize(item.areaSqFt, filters.plotSize)) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExploreLocality = (locality: PuneLocality) => {
    setFilters({
      ...INITIAL_FILTERS,
      locality,
    });
    scrollToSection('properties');
  };

  const handleRequestSiteVisit = (property: PropertyListing) => {
    setSiteVisitProperty(property);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#FAF5EA] text-[#10110F]">
      <Navbar />

      <main>
        <HeroSection
          filters={{
            locality: filters.locality,
            budget: filters.budget,
            plotSize: filters.plotSize,
          }}
          onChangeFilters={(heroFilters) =>
            setFilters((prev) => ({ ...prev, ...heroFilters }))
          }
          onSearchSubmit={() => scrollToSection('properties')}
        />

        <PropertyListingsSection
          listings={filteredListings}
          filters={filters}
          onChangeFilters={setFilters}
          onResetFilters={() => setFilters(INITIAL_FILTERS)}
          onSelectProperty={setSelectedProperty}
        />

        <InvestmentInsightsSection
          onExploreLocality={handleExploreLocality}
        />

        <WhyGokarnaSection />

        <LocationExplorerSection onExploreLocality={handleExploreLocality} />

        <InstagramSection />

        <ContactSection preselectedProperty={siteVisitProperty} />
      </main>

      <Footer onOpenLegal={setLegalDoc} />

      <PropertyDetailModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onRequestSiteVisit={handleRequestSiteVisit}
      />

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}

export default App;
