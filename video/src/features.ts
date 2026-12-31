import { billsTrackerFeatures } from './mocks/bills-tracker';
import { greenwoodsFeatures } from './mocks/greenwoods';
import { fullstackOrchestratorFeatures } from './mocks/fullstack-orchestrator';
import { monitoringPortalFeatures } from './mocks/monitoring-portal';
import { nzCompanyWebsiteFeatures } from './mocks/nz-company-website';
import { petopsFeatures } from './mocks/petops';
import { secureSaverFeatures } from './mocks/secure-saver';
import { sparkLmsFeatures } from './mocks/sparklms';
import { universeAiFeatures } from './mocks/universe-ai';
import { videoGeneratorFeatures } from './mocks/video-generator';
import type { Feature } from './scenes';

// Looked up by slug at render time: composition props must be JSON-serializable, so components can't go in them.
export const featuresBySlug: Record<string, Feature[]> = {
  greenwoods: greenwoodsFeatures,
  'nz-company-website': nzCompanyWebsiteFeatures,
  'secure-saver': secureSaverFeatures,
  'bills-tracker': billsTrackerFeatures,
  'video-generator': videoGeneratorFeatures,
  sparklms: sparkLmsFeatures,
  'monitoring-portal': monitoringPortalFeatures,
  'universe-ai': universeAiFeatures,
  'fullstack-orchestrator': fullstackOrchestratorFeatures,
  petops: petopsFeatures,
};
