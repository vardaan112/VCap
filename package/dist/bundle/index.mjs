var actions = /*#__PURE__*/Object.freeze({
    __proto__: null
});

var interfaces = /*#__PURE__*/Object.freeze({
    __proto__: null
});

const $osdkMetadata = { extraUserAgent: 'typescript-sdk/0.1.0 typescript-sdk-generator/2.7.0' };
const $ontologyRid = 'ri.ontology.main.ontology.06a90eb6-02f9-4b80-b69b-bf573fc8e011';

const Alerts = {
    type: 'object',
    apiName: 'Alerts',
    osdkMetadata: $osdkMetadata,
    internalDoNotUseMetadata: {
        rid: 'ri.ontology.main.object-type.8e65e746-6a66-444b-a83f-8dec4faa057d',
    },
};

const Assets = {
    type: 'object',
    apiName: 'Assets',
    osdkMetadata: $osdkMetadata,
    internalDoNotUseMetadata: {
        rid: 'ri.ontology.main.object-type.8e510f24-c801-40ea-b6bd-137cc7cfcc75',
    },
};

const ClimateRiskUsCounty = {
    type: 'object',
    apiName: 'ClimateRiskUsCounty',
    osdkMetadata: $osdkMetadata,
    internalDoNotUseMetadata: {
        rid: 'ri.ontology.main.object-type.33e9ae42-1ff7-4edf-b040-200f3dc91d58',
    },
};

const GeopoliticalEventSignals = {
    type: 'object',
    apiName: 'GeopoliticalEventSignals',
    osdkMetadata: $osdkMetadata,
    internalDoNotUseMetadata: {
        rid: 'ri.ontology.main.object-type.d35c1b55-96f2-499a-95b0-43f9284f1d9f',
    },
};

const Portfolio = {
    type: 'object',
    apiName: 'Portfolio',
    osdkMetadata: $osdkMetadata,
    internalDoNotUseMetadata: {
        rid: 'ri.ontology.main.object-type.f0ca3adc-298d-4c35-be9f-d2cd6074a1ec',
    },
};

const Recommendations = {
    type: 'object',
    apiName: 'Recommendations',
    osdkMetadata: $osdkMetadata,
    internalDoNotUseMetadata: {
        rid: 'ri.ontology.main.object-type.4903266d-679f-45c6-9d61-3ae33b789b86',
    },
};

const WeatherSignals = {
    type: 'object',
    apiName: 'WeatherSignals',
    osdkMetadata: $osdkMetadata,
    internalDoNotUseMetadata: {
        rid: 'ri.ontology.main.object-type.3d61abac-b952-41b1-bb0b-3ac8041496e7',
    },
};

var objects = /*#__PURE__*/Object.freeze({
    __proto__: null,
    Alerts: Alerts,
    Assets: Assets,
    ClimateRiskUsCounty: ClimateRiskUsCounty,
    GeopoliticalEventSignals: GeopoliticalEventSignals,
    Portfolio: Portfolio,
    Recommendations: Recommendations,
    WeatherSignals: WeatherSignals
});

const assetRiskSumary = {
    apiName: 'assetRiskSumary',
    type: 'query',
    version: '1.1.0',
    isFixedVersion: false,
    osdkMetadata: $osdkMetadata,
};

var queries = /*#__PURE__*/Object.freeze({
    __proto__: null,
    assetRiskSumary: assetRiskSumary
});

export { actions as $Actions, interfaces as $Interfaces, objects as $Objects, queries as $Queries, $ontologyRid, $osdkMetadata, Alerts, Assets, ClimateRiskUsCounty, GeopoliticalEventSignals, Portfolio, Recommendations, WeatherSignals, assetRiskSumary };
