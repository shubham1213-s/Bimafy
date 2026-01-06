import React, { useState } from 'react';
import { Check, X, Download, Star, Shield, Heart, Car, Home } from 'lucide-react';
import jsPDF from 'jspdf';


interface Policy {
  id: string;
  name: string;
  type: 'health' | 'life' | 'vehicle' | 'home';
  provider: string;
  premium: string;
  coverage: string;
  rating: number;
  features: string[];
  notIncluded: string[];
  badge?: string;
  recommended?: boolean;
}

const PolicyComparison: React.FC = () => {
  const [selectedType, setSelectedType] = useState<'health' | 'life' | 'vehicle' | 'home'>('health');
  const [selectedPolicies, setSelectedPolicies] = useState<string[]>([]);

  const policies: Record<string, Policy[]> = {
    health: [
      {
        id: 'h1',
        name: 'Family Health Shield Pro',
        type: 'health',
        provider: 'Star Health',
        premium: '₹2,400/month',
        coverage: '₹5,00,000',
        rating: 4.8,
        recommended: true,
        badge: 'AI Recommended',
        features: [
          'Cashless Treatment at 8000+ hospitals',
          'Pre-existing Conditions Covered after 2 years',
          'Maternity Benefits up to ₹50,000',
          'Mental Health Coverage',
          'Annual Health Check-up',
          'Ambulance Cover up to ₹2,000',
          'Day Care Procedures Covered'
        ],
        notIncluded: [
          'Cosmetic Surgery',
          'Alternative Medicine',
          'Experimental Treatments'
        ]
      },
      {
        id: 'h2',
        name: 'Essential Health Care',
        type: 'health',
        provider: 'HDFC ERGO',
        premium: '₹1,800/month',
        coverage: '₹3,00,000',
        rating: 4.5,
        badge: 'Budget Friendly',
        features: [
          'Cashless Treatment at 5000+ hospitals',
          'Pre-existing Conditions after 4 years',
          'Emergency Ambulance Cover',
          'Room Rent up to ₹5,000/day',
          'ICU Cover',
          'Surgical Procedures'
        ],
        notIncluded: [
          'Maternity Benefits',
          'Mental Health Coverage',
          'Alternative Medicine',
          'Dental Treatment'
        ]
      },
      {
        id: 'h3',
        name: 'Premium Family Cover',
        type: 'health',
        provider: 'Max Bupa',
        premium: '₹3,200/month',
        coverage: '₹10,00,000',
        rating: 4.9,
        badge: 'Comprehensive',
        features: [
          'Cashless Treatment at 10000+ hospitals',
          'Pre-existing Conditions Covered from Day 1',
          'Unlimited Maternity Benefits',
          'Mental Health & Addiction Treatment',
          'International Coverage',
          'Home Healthcare Services',
          'Second Medical Opinion'
        ],
        notIncluded: [
          'Cosmetic Surgery',
          'War-related Injuries'
        ]
      }
    ],
    life: [
      {
        id: 'l1',
        name: 'Term Life Secure Plus',
        type: 'life',
        provider: 'LIC',
        premium: '₹800/month',
        coverage: '₹25,00,000',
        rating: 4.9,
        recommended: true,
        badge: 'Best Value',
        features: [
          '100% Claim Settlement Record',
          'Accidental Death Benefit (Double)',
          'Terminal Illness Cover',
          'Flexible Premium Payment',
          'Tax Benefits under 80C',
          'Online Policy Management'
        ],
        notIncluded: [
          'Maturity Benefits',
          'Suicide within 1 year',
          'Death due to intoxication'
        ]
      },
      {
        id: 'l2',
        name: 'Max Life Smart Term',
        type: 'life',
        provider: 'Max Life',
        premium: '₹750/month',
        coverage: '₹20,00,000',
        rating: 4.7,
        badge: 'Popular Choice',
        features: [
          'Quick Claim Settlement',
          'Terminal Illness Benefit',
          'Accidental Death Benefit',
          'Premium Return Option',
          'Critical Illness Rider Available'
        ],
        notIncluded: [
          'Natural Death after 80 years',
          'Self-inflicted Injuries',
          'Participation in War'
        ]
      }
    ],
    vehicle: [
      {
        id: 'v1',
        name: 'Comprehensive Auto Cover',
        type: 'vehicle',
        provider: 'Bajaj Allianz',
        premium: '₹450/month',
        coverage: '₹8,00,000',
        rating: 4.6,
        badge: 'Popular',
        features: [
          'Zero Depreciation Cover',
          'Engine Protection',
          'Personal Accident Cover ₹15 lakhs',
          '24/7 Roadside Assistance',
          'Key Replacement',
          'Emergency Hotel & Travel Expenses'
        ],
        notIncluded: [
          'Mechanical Breakdown',
          'Wear and Tear',
          'Racing or Speed Testing'
        ]
      }
    ],
    home: [
      {
        id: 'ho1',
        name: 'Home Shield Complete',
        type: 'home',
        provider: 'ICICI Lombard',
        premium: '₹300/month',
        coverage: '₹15,00,000',
        rating: 4.4,
        badge: 'Comprehensive',
        features: [
          'Fire & Allied Perils',
          'Burglary & Theft Protection',
          'Electronic Equipment Cover',
          'Public Liability Cover',
          'Alternative Accommodation',
          'Loss of Rent Coverage'
        ],
        notIncluded: [
          'War Risks',
          'Nuclear Perils',
          'Gradual Deterioration'
        ]
      }
    ]
  };

  const typeIcons = {
    health: Heart,
    life: Shield,
    vehicle: Car,
    home: Home
  };

  const togglePolicySelection = (policyId: string) => {
    setSelectedPolicies(prev => 
      prev.includes(policyId)
        ? prev.filter(id => id !== policyId)
        : prev.length < 3 ? [...prev, policyId] : prev
    );
  };

  const generatePDFReport = () => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Policy Comparison Report", 14, 20);

  selectedPoliciesData.forEach((policy, index) => {
    const y = 40 + index * 40;
    doc.setFontSize(14);
    doc.text(`${policy.name} (${policy.provider})`, 14, y);
    doc.setFontSize(12);
    doc.text(`Premium: ${policy.premium}`, 14, y + 10);
    doc.text(`Coverage: ${policy.coverage}`, 14, y + 20);
    doc.text(`Rating: ${policy.rating}`, 14, y + 30);
  });

  doc.save("policy-comparison.pdf");
};


  const currentPolicies = policies[selectedType] || [];
  const selectedPoliciesData = currentPolicies.filter(p => selectedPolicies.includes(p.id));

  return (
    <section id="compare" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Compare <span className="text-indigo-600">Insurance Plans</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Side-by-side comparison of coverage, premiums, and benefits with downloadable reports.
          </p>
        </div>

        {/* Type Selector */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl p-2 shadow-lg">
            {Object.entries(typeIcons).map(([type, Icon]) => (
              <button
                key={type}
                onClick={() => {
                  setSelectedType(type as any);
                  setSelectedPolicies([]);
                }}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all ${
                  selectedType === type
                    ? 'bg-indigo-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="capitalize">{type}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Policy Selection */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Select policies to compare (up to 3):</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentPolicies.map((policy) => (
              <div
                key={policy.id}
                className={`bg-white rounded-xl shadow-lg p-6 cursor-pointer transition-all ${
                  selectedPolicies.includes(policy.id)
                    ? 'ring-2 ring-indigo-500 shadow-xl'
                    : 'hover:shadow-xl'
                }`}
                onClick={() => togglePolicySelection(policy.id)}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-lg text-gray-900">{policy.name}</h4>
                    <p className="text-gray-600">{policy.provider}</p>
                  </div>
                  {policy.badge && (
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      policy.recommended ? 'bg-indigo-100 text-indigo-800' :
                      policy.badge === 'Best Value' ? 'bg-green-100 text-green-800' :
                      policy.badge === 'Budget Friendly' ? 'bg-blue-100 text-blue-800' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {policy.badge}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm text-gray-600">Premium</p>
                    <p className="font-bold text-indigo-600">{policy.premium}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm text-gray-600">Coverage</p>
                    <p className="font-bold text-green-600">{policy.coverage}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{policy.rating}</span>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedPolicies.includes(policy.id)
                      ? 'bg-indigo-600 border-indigo-600'
                      : 'border-gray-300'
                  }`}>
                    {selectedPolicies.includes(policy.id) && (
                      <Check className="h-4 w-4 text-white" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        {selectedPoliciesData.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold">Policy Comparison</h3>
                <button
                  onClick={generatePDFReport}
                  className="flex items-center space-x-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-colors"
                >
                  <Download className="h-5 w-5" />
                  <span>Download PDF Report</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <td className="px-6 py-4 font-semibold text-gray-900">Features</td>
                    {selectedPoliciesData.map((policy) => (
                      <td key={policy.id} className="px-6 py-4 text-center">
                        <div className="font-bold text-gray-900">{policy.name}</div>
                        <div className="text-sm text-gray-600">{policy.provider}</div>
                      </td>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-gray-200">
                    <td className="px-6 py-4 font-medium text-gray-900">Monthly Premium</td>
                    {selectedPoliciesData.map((policy) => (
                      <td key={policy.id} className="px-6 py-4 text-center font-bold text-indigo-600">
                        {policy.premium}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-t border-gray-200 bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">Coverage Amount</td>
                    {selectedPoliciesData.map((policy) => (
                      <td key={policy.id} className="px-6 py-4 text-center font-bold text-green-600">
                        {policy.coverage}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-t border-gray-200">
                    <td className="px-6 py-4 font-medium text-gray-900">Rating</td>
                    {selectedPoliciesData.map((policy) => (
                      <td key={policy.id} className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center space-x-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold">{policy.rating}</span>
                        </div>
                      </td>
                    ))}
                  </tr>
                  
                  {/* Features comparison */}
                  <tr className="border-t border-gray-200 bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">Key Features</td>
                    {selectedPoliciesData.map((policy) => (
                      <td key={policy.id} className="px-6 py-4">
                        <ul className="space-y-1 text-sm">
                          {policy.features.slice(0, 3).map((feature, idx) => (
                            <li key={idx} className="flex items-center text-green-700">
                              <Check className="h-4 w-4 mr-2 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                          {policy.features.length > 3 && (
                            <li className="text-gray-500 text-xs">
                              +{policy.features.length - 3} more features
                            </li>
                          )}
                        </ul>
                      </td>
                    ))}
                  </tr>

                  <tr className="border-t border-gray-200">
                    <td className="px-6 py-4 font-medium text-gray-900">Not Included</td>
                    {selectedPoliciesData.map((policy) => (
                      <td key={policy.id} className="px-6 py-4">
                        <ul className="space-y-1 text-sm">
                          {policy.notIncluded.map((item, idx) => (
                            <li key={idx} className="flex items-center text-red-600">
                              <X className="h-4 w-4 mr-2 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {selectedPoliciesData.length > 0 && (
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">AI Recommendation</h3>
            <div className="bg-white rounded-lg p-6 border border-indigo-200">
              <p className="text-gray-800 leading-relaxed">
                Based on your comparison, <strong>
                {selectedPoliciesData.find(p => p.recommended)?.name || selectedPoliciesData[0]?.name}
                </strong> offers the best value for your needs. It provides comprehensive coverage with competitive pricing. 
                The key advantages include extensive hospital network, quick claim settlement, and additional benefits 
                that align with your risk profile. Consider the premium difference against the additional coverage benefits 
                when making your final decision.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PolicyComparison;