/**
 * Generates crisp, editable B2B intro messages referencing the exact
 * matched product, quantity, region, and certification.
 */

function generateIntroMessage({ fromCompany, toCompany, matchType, requirement, capability }) {
  const certs =
    requirement?.certifications?.length > 0
      ? requirement.certifications.join(' & ')
      : capability?.certifications?.length > 0
        ? capability.certifications.join(' & ')
        : 'verified';

  const region = requirement?.region || toCompany?.state || 'India';
  const qty = requirement?.quantity || capability?.quantity || 'recurring monthly volume';
  const product = matchType === 'capacity' ? capability?.title || requirement?.title : requirement?.title || capability?.title;

  if (matchType === 'capacity') {
    return `Hi ${toCompany.name} team,\n\nWe noticed your active requirement for ${requirement?.title || product} (${qty}) with delivery in ${region}. At ${fromCompany.name} (${fromCompany.city}, ${fromCompany.state_code}), we currently have spare capacity for ${capability?.title || product} (${capability?.quantity || 'ready slots'}, MOQ ${capability?.minOrder || 'flexible'}) backed by ${certs} compliance.\n\nWould you be open to a quick 15-minute call this week to share specs, trial batch timelines, and pricing?\n\nBest regards,\n${fromCompany.name} Partnerships`;
  }

  return `Hi ${toCompany.name} team,\n\nWe are sourcing ${requirement?.title || product} (${qty}) for delivery to ${region}, and DealFlow matched your capability (${capability?.title || product}) as a top fit—verified for ${certs}, MOQ ${capability?.minOrder || 'within our volume'}, and regional coverage.\n\nOur target budget is ${requirement?.budget || 'competitive wholesale pricing'}. Could you share your latest rate card, sample lead time, and dispatch schedule?\n\nBest regards,\n${fromCompany.name} Procurement`;
}

module.exports = { generateIntroMessage };
