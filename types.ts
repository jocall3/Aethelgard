
export interface Feature {
    name: string;
    description: string;
}

export type ResourceType = 'EC2Instance' | 'S3Bucket' | 'RDSInstance' | 'KubernetesPod' | 'LambdaFunction' | 'Disk' | 'NetworkInterface' | 'LoadBalancer' | 'NatGateway' | 'ManagedDatabase' | 'VirtualMachine' | 'StorageAccount' | 'FunctionApp' | 'ContainerInstance' | 'DataLake' | 'CDN' | 'VPN' | 'Firewall' | 'Queue' | 'Topic' | 'KeyVault' | 'Registry' | 'SearchService' | 'MachineLearningWorkspace' | 'DataFactory';

export type CloudProvider = 'AWS' | 'Azure' | 'GCP' | 'OnPremise';

export interface CloudResource {
    id: string;
    name: string;
    type: ResourceType;
    provider: CloudProvider;
    region: string;
    status: 'running' | 'stopped' | 'terminated' | 'idle' | 'provisioned' | 'active' | 'inactive';
    tags: Record<string, string>;
    configuration: Record<string, any>;
    costPerUnitPerHour?: number;
    unit?: string;
    parentResourceId?: string;
    associatedWorkloadId?: string;
}

export interface UsageData {
    resourceId: string;
    timestamp: number;
    metric: 'cpu_utilization' | 'memory_utilization' | 'network_in' | 'network_out' | 'disk_reads' | 'disk_writes' | 'requests' | 'data_processed_gb' | 'active_connections';
    value: number;
    unit: string;
    aggregationPeriodHours?: number;
}

export interface CostData {
    resourceId: string;
    timestamp: number;
    periodDays: number;
    totalCost: number;
    currency: string;
    serviceType: string;
    usageQuantity?: number;
    unit?: string;
    costComponents?: { name: string; cost: number; unit?: string }[];
}

export type OptimizationType = 'Rightsizing' | 'WasteElimination' | 'ReservedInstance' | 'SpotInstance' | 'PolicyViolation' | 'DataTransferOptimization' | 'ArchitecturalRefinement';

export type RecoSeverity = 'critical' | 'high' | 'medium' | 'low';

export interface OptimizationRecommendation {
    id: string;
    resourceId: string;
    type: OptimizationType;
    severity: RecoSeverity;
    potentialSavingsUSD: number;
    description: string;
    justification: string;
    confidenceScore: number;
    ethicalImpactScore: number;
    estimatedPerformanceImpact: 'none' | 'low' | 'medium' | 'high' | 'high_if_in_use' | 'low_if_correctly_sized' | 'low_if_truly_idle';
    recommendedAction: 'terminate' | 'resize' | 'modify_configuration' | 'purchase_ri_sp' | 'migrate_to_spot' | 'refactor_architecture';
    targetConfiguration?: Record<string, any>;
    relatedResources?: string[];
    provenanceDetails?: {
        dataSources: string[];
        analysisSteps: string[];
        modelsUsed: string[];
    };
    status: 'pending' | 'approved' | 'rejected' | 'applied';
    proposedByOracle: string;
}

export interface OptimizationPolicy {
    id: string;
    name: string;
    description: string;
    ruleType: 'TagBasedExclusion' | 'CostThresholdAlert' | 'UtilizationThreshold' | 'AutomatedAction';
    criteria: Record<string, any>;
    action: 'alert' | 'recommend' | 'auto_stop' | 'auto_resize' | 'no_action';
    enabled: boolean;
    priority: number;
}

export type AnomalyType = 'cost_spike' | 'usage_deviation' | 'new_resource_type' | 'unexpected_data_transfer';

export interface CostAnomaly {
    id: string;
    resourceId?: string;
    timestamp: number;
    anomalyType: AnomalyType;
    severity: 'critical' | 'high' | 'medium';
    description: string;
    observedValue: number;
    expectedValue: number;
    deviationPercentage: number;
    justification: string;
    recommendationId?: string;
}

export interface CostProjection {
    timestamp: number;
    projectedCostUSD: number;
    confidenceIntervalLower?: number;
    confidenceIntervalUpper?: number;
    factorsConsidered: string[];
    scenarioName?: string;
}

export interface AethelgardInsight {
    id: string;
    title: string;
    description: string;
    category: 'Architecture' | 'OperationalEfficiency' | 'SecurityCompliance' | 'CostOptimization';
    relevanceScore: number;
    generatedBy: 'Lumina' | 'Chronos' | 'Agora' | 'Ethos';
    details: Record<string, any>;
    timestamp: number;
}
