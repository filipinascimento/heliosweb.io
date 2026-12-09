
# Helios Web API

<img class="helios-api-logo" src="../../assets/helios-logo.svg" alt="Helios Web logo">

<p class="helios-api-version">Version 0.12.0</p>

Helios Web is the browser visualization layer: renderer selection, camera and interaction state, behaviors, mappers, filters, layouts, persistence, and export. The reference below is grouped by the way users usually extend or configure a visualization.

## Core

<p class="helios-api-group-description">The main visualization controller and primary user-facing entry points.</p>
<div class="helios-api-directory">
<a class="helios-api-directory-item" href="Helios/">
<span>class</span>
<strong>Helios</strong>
<em>Main Helios Web visualization controller for one `helios-network` graph.</em>
</a>
</div>


## Constants

<p class="helios-api-group-description">Named event ids, figure presets, and other exported constant surfaces.</p>
<div class="helios-api-directory">
<a class="helios-api-directory-item" href="EVENTS/">
<span>symbol</span>
<strong>EVENTS</strong>
<em>Stable event names emitted by `Helios` instances.</em>
</a>
<a class="helios-api-directory-item" href="FIGURE_EXPORT_PRESETS/">
<span>symbol</span>
<strong>FIGURE_EXPORT_PRESETS</strong>
<em>Built-in figure size presets for Helios exports.</em>
</a>
</div>


## Behaviors

<p class="helios-api-group-description">Composable behavior modules for interaction, labels, legends, mappers, filters, interface state, and export controls.</p>
<div class="helios-api-directory">
<a class="helios-api-directory-item" href="AppearanceBehavior/">
<span>class</span>
<strong>AppearanceBehavior</strong>
<em>Built-in behavior for global visual appearance and render quality.</em>
</a>
<a class="helios-api-directory-item" href="Behavior/">
<span>class</span>
<strong>Behavior</strong>
<em>Base class for reusable Helios application behaviors.</em>
</a>
<a class="helios-api-directory-item" href="BEHAVIOR_IDS/">
<span>symbol</span>
<strong>BEHAVIOR_IDS</strong>
<em>Ordered ids for the built-in behavior set.</em>
</a>
<a class="helios-api-directory-item" href="BehaviorManager/">
<span>class</span>
<strong>BehaviorManager</strong>
<em>Runtime owner for active behavior instances on a Helios visualization.</em>
</a>
<a class="helios-api-directory-item" href="BehaviorRegistry/">
<span>class</span>
<strong>BehaviorRegistry</strong>
<em>Registry mapping behavior ids to behavior constructors or factories.</em>
</a>
<a class="helios-api-directory-item" href="createDefaultBehaviorRegistry/">
<span>function</span>
<strong>createDefaultBehaviorRegistry</strong>
<em>Create a registry containing all built-in Helios Web behaviors.</em>
</a>
<a class="helios-api-directory-item" href="ExporterBehavior/">
<span>class</span>
<strong>ExporterBehavior</strong>
<em>Built-in behavior for figure export settings and preview capture.</em>
</a>
<a class="helios-api-directory-item" href="FilterBehavior/">
<span>class</span>
<strong>FilterBehavior</strong>
<em>Built-in behavior for graph filtering.</em>
</a>
<a class="helios-api-directory-item" href="HoverBehavior/">
<span>class</span>
<strong>HoverBehavior</strong>
<em>Built-in behavior for hover picking and hover labels.</em>
</a>
<a class="helios-api-directory-item" href="InterfaceBehavior/">
<span>class</span>
<strong>InterfaceBehavior</strong>
<em>Built-in behavior for responsive interface and touch-oriented app state.</em>
</a>
<a class="helios-api-directory-item" href="LabelsBehavior/">
<span>class</span>
<strong>LabelsBehavior</strong>
<em>Public state and runtime owner for the modular label system. Helios retains only a small facade; this behavior constructs and destroys HeliosLabelHost + LabelSystem and owns every subscription.</em>
</a>
<a class="helios-api-directory-item" href="LayoutBehavior/">
<span>class</span>
<strong>LayoutBehavior</strong>
<em>Built-in behavior for choosing and controlling the active layout.</em>
</a>
<a class="helios-api-directory-item" href="LegendsBehavior/">
<span>class</span>
<strong>LegendsBehavior</strong>
<em>Built-in behavior for legend overlays.</em>
</a>
<a class="helios-api-directory-item" href="MappersBehavior/">
<span>class</span>
<strong>MappersBehavior</strong>
<em>Built-in behavior for node, edge and label appearance mappers.</em>
</a>
<a class="helios-api-directory-item" href="SelectionBehavior/">
<span>class</span>
<strong>SelectionBehavior</strong>
<em>Built-in behavior for node and edge selection state.</em>
</a>
</div>


## Layouts

<p class="helios-api-group-description">Layout controllers and position delegates for static, worker, D3 force, and GPU force layouts.</p>
<div class="helios-api-directory">
<a class="helios-api-directory-item" href="D3Force3DLayout/">
<span>class</span>
<strong>D3Force3DLayout</strong>
<em>Worker-backed layout adapter for the D3 Force 3D engine.</em>
</a>
<a class="helios-api-directory-item" href="DEFAULT_LAYOUT_TUNING_MODEL/">
<span>symbol</span>
<strong>DEFAULT_LAYOUT_TUNING_MODEL</strong>
<em>Default model used to tune GPU force layout options from graph statistics.</em>
</a>
<a class="helios-api-directory-item" href="extractLayoutTuningFeatures/">
<span>function</span>
<strong>extractLayoutTuningFeatures</strong>
<em>Extract graph features used by the layout tuning model.</em>
</a>
<a class="helios-api-directory-item" href="GpuForceLayout/">
<span>class</span>
<strong>GpuForceLayout</strong>
<em>GPU-backed force layout that can run through WebGPU or WebGL2 delegates.</em>
</a>
<a class="helios-api-directory-item" href="GpuForcePositionDelegate/">
<span>class</span>
<strong>GpuForcePositionDelegate</strong>
<em>Position delegate used by GPU force layouts.</em>
</a>
<a class="helios-api-directory-item" href="Layout/">
<span>class</span>
<strong>Layout</strong>
<em>Base class for layout algorithms.</em>
</a>
<a class="helios-api-directory-item" href="PositionDelegate/">
<span>class</span>
<strong>PositionDelegate</strong>
<em>Abstract source for layout positions owned outside the network buffers.</em>
</a>
<a class="helios-api-directory-item" href="predictLayoutTuningOptions/">
<span>function</span>
<strong>predictLayoutTuningOptions</strong>
<em>Predict layout option overrides for a network using the layout tuning model.</em>
</a>
<a class="helios-api-directory-item" href="StaticLayout/">
<span>class</span>
<strong>StaticLayout</strong>
<em>Layout that keeps existing node positions fixed.</em>
</a>
<a class="helios-api-directory-item" href="WorkerLayout/">
<span>class</span>
<strong>WorkerLayout</strong>
<em>Worker-backed force or jitter layout.</em>
</a>
</div>


## Mappers

<p class="helios-api-group-description">Visual attribute mapping primitives used to bind graph data to colors, sizes, opacity, and related channels.</p>
<div class="helios-api-directory">
<a class="helios-api-directory-item" href="Mapper/">
<span>class</span>
<strong>Mapper</strong>
<em>Low-level mapper for node, edge, or label appearance.</em>
</a>
<a class="helios-api-directory-item" href="MapperCollection/">
<span>class</span>
<strong>MapperCollection</strong>
<em>Collection of named mappers for either node or edge visuals.</em>
</a>
<a class="helios-api-directory-item" href="VISUAL_ATTRIBUTES/">
<span>symbol</span>
<strong>VISUAL_ATTRIBUTES</strong>
<em>Map of public mapper channel names to internal Helios visual attribute names.</em>
</a>
<a class="helios-api-directory-item" href="VisualAttributes/">
<span>class</span>
<strong>VisualAttributes</strong>
<em>Ensures required visual attributes exist on the Helios network, seeds defaults, and provides helpers to apply mappers into sparse buffers.</em>
</a>
</div>


## Filters

<p class="helios-api-group-description">Filter builders and behavior APIs for render-only or render-and-layout graph filtering.</p>
<div class="helios-api-directory">
<a class="helios-api-directory-item" href="DensityInteractionFilter/">
<span>symbol</span>
<strong>DensityInteractionFilter</strong>
<em>Interaction state used to choose which nodes contribute to a density overlay.</em>
</a>
<a class="helios-api-directory-item" href="HeliosFilter/">
<span>class</span>
<strong>HeliosFilter</strong>
<em>Builder for reusable graph filter rule sets.</em>
</a>
</div>


## Export

<p class="helios-api-group-description">Figure export presets, capability checks, PNG/SVG capture, and preview helpers.</p>
<div class="helios-api-directory">
<a class="helios-api-directory-item" href="buildFigureExportPresetList/">
<span>function</span>
<strong>buildFigureExportPresetList</strong>
<em>Build export preset metadata for a viewport and renderer capability.</em>
</a>
<a class="helios-api-directory-item" href="ExportedStateFormat/">
<span>symbol</span>
<strong>ExportedStateFormat</strong>
<em>Representation returned by visualization-state export.</em>
</a>
<a class="helios-api-directory-item" href="getFigureExportCapability/">
<span>function</span>
<strong>getFigureExportCapability</strong>
<em>Resolve renderer limits that constrain figure export dimensions.</em>
</a>
<a class="helios-api-directory-item" href="resolveFigureExportOptions/">
<span>function</span>
<strong>resolveFigureExportOptions</strong>
<em>Normalize figure export options into concrete dimensions and capture flags.</em>
</a>
</div>


## Persistence

<p class="helios-api-group-description">State manager, storage manager, session, preference, and envelope APIs for saving and restoring visualization state.</p>
<div class="helios-api-directory">
<a class="helios-api-directory-item" href="applyOverridesToVisualizationState/">
<span>function</span>
<strong>applyOverridesToVisualizationState</strong>
<em>Apply sparse dotted-path overrides to a visualization state object.</em>
</a>
<a class="helios-api-directory-item" href="BrowserStorageManager/">
<span>class</span>
<strong>BrowserStorageManager</strong>
<em>Browser storage manager backed by IndexedDB and Web Storage fallbacks.</em>
</a>
<a class="helios-api-directory-item" href="createDefaultNetworkSource/">
<span>function</span>
<strong>createDefaultNetworkSource</strong>
<em>Normalize source-network metadata stored with visualization state.</em>
</a>
<a class="helios-api-directory-item" href="createDefaultPreferencesState/">
<span>function</span>
<strong>createDefaultPreferencesState</strong>
<em>Normalize a preferences payload into the current public preference shape.</em>
</a>
<a class="helios-api-directory-item" href="createDefaultUIState/">
<span>function</span>
<strong>createDefaultUIState</strong>
<em>Normalize a UI payload into the current serializable UI state shape.</em>
</a>
<a class="helios-api-directory-item" href="createHeliosStorageManager/">
<span>function</span>
<strong>createHeliosStorageManager</strong>
<em>Create the storage manager selected by a Helios `storage` constructor option.</em>
</a>
<a class="helios-api-directory-item" href="createMemoryIndexedDBFactory/">
<span>function</span>
<strong>createMemoryIndexedDBFactory</strong>
<em>Create an in-memory IndexedDB-like factory for persistence tests.</em>
</a>
<a class="helios-api-directory-item" href="createMemoryStorage/">
<span>function</span>
<strong>createMemoryStorage</strong>
<em>Create an in-memory Storage-compatible object.</em>
</a>
<a class="helios-api-directory-item" href="createPersistenceEnvelope/">
<span>function</span>
<strong>createPersistenceEnvelope</strong>
<em>Create a versioned persistence envelope.</em>
</a>
<a class="helios-api-directory-item" href="diffOverrideMaps/">
<span>function</span>
<strong>diffOverrideMaps</strong>
<em>Compute sparse override differences between two flattened override maps.</em>
</a>
<a class="helios-api-directory-item" href="DummyStorageManager/">
<span>class</span>
<strong>DummyStorageManager</strong>
<em>In-memory storage facade used when durable persistence is disabled.</em>
</a>
<a class="helios-api-directory-item" href="flattenVisualizationOverrides/">
<span>function</span>
<strong>flattenVisualizationOverrides</strong>
<em>Flatten visualization state into sparse dotted override paths.</em>
</a>
<a class="helios-api-directory-item" href="HeliosStateManager/">
<span>class</span>
<strong>HeliosStateManager</strong>
<em>Central live state graph for Helios defaults, bindings, overrides, and reset status.</em>
</a>
<a class="helios-api-directory-item" href="HeliosStorageManager/">
<span>class</span>
<strong>HeliosStorageManager</strong>
<em>Base storage facade for Helios state snapshots, sessions, and portable network state.</em>
</a>
<a class="helios-api-directory-item" href="IndexedDBSessionStore/">
<span>class</span>
<strong>IndexedDBSessionStore</strong>
<em>Session store backed by IndexedDB.</em>
</a>
<a class="helios-api-directory-item" href="LocalStoragePreferenceStore/">
<span>class</span>
<strong>LocalStoragePreferenceStore</strong>
<em>Preference store backed by the browser `localStorage` API.</em>
</a>
<a class="helios-api-directory-item" href="migratePersistenceEnvelope/">
<span>function</span>
<strong>migratePersistenceEnvelope</strong>
<em>Normalize a partial persistence object into the current envelope.</em>
</a>
<a class="helios-api-directory-item" href="parsePersistenceEnvelope/">
<span>function</span>
<strong>parsePersistenceEnvelope</strong>
<em>Parse and migrate persistence input.</em>
</a>
<a class="helios-api-directory-item" href="PERSISTENCE_KINDS/">
<span>symbol</span>
<strong>PERSISTENCE_KINDS</strong>
<em>Supported persistence envelope kinds.</em>
</a>
<a class="helios-api-directory-item" href="PERSISTENCE_SCHEMA_VERSION/">
<span>symbol</span>
<strong>PERSISTENCE_SCHEMA_VERSION</strong>
<em>Current schema version for Helios Web persistence envelopes.</em>
</a>
<a class="helios-api-directory-item" href="RemoteStorageManager/">
<span>class</span>
<strong>RemoteStorageManager</strong>
<em>Storage manager that delegates session records to a host-provided client.</em>
</a>
<a class="helios-api-directory-item" href="serializePersistenceEnvelope/">
<span>function</span>
<strong>serializePersistenceEnvelope</strong>
<em>Serialize a persistence envelope to JSON.</em>
</a>
<a class="helios-api-directory-item" href="SessionStore/">
<span>class</span>
<strong>SessionStore</strong>
<em>Low-level session record store used by Helios storage managers.</em>
</a>
<a class="helios-api-directory-item" href="StateBindingController/">
<span>class</span>
<strong>StateBindingController</strong>
<em>Binding controller that keeps registered state entries synchronized with runtime owners.</em>
</a>
<a class="helios-api-directory-item" href="StateTransaction/">
<span>class</span>
<strong>StateTransaction</strong>
<em>Helper passed to `HeliosStateManager.transaction()` for grouped state writes.</em>
</a>
<a class="helios-api-directory-item" href="StateUpdateMode/">
<span>symbol</span>
<strong>StateUpdateMode</strong>
<em>How `nodeState()` and `edgeState()` combine a bit mask with existing state bits.</em>
</a>
<a class="helios-api-directory-item" href="StateValueType/">
<span>symbol</span>
<strong>StateValueType</strong>
<em>Value type declared by a state entry descriptor.</em>
</a>
<a class="helios-api-directory-item" href="StorageStateScope/">
<span>symbol</span>
<strong>StorageStateScope</strong>
<em>Persistence scope for a registered state entry.</em>
</a>
<a class="helios-api-directory-item" href="StorageType/">
<span>symbol</span>
<strong>StorageType</strong>
<em>Storage backend requested in the Helios storage configuration.</em>
</a>
<a class="helios-api-directory-item" href="UIAttribute/">
<span>class</span>
<strong>UIAttribute</strong>
<em>Observable UI attribute descriptor used to bind controls to Helios state.</em>
</a>
</div>


## Internal

<p class="helios-api-group-description">Advanced exported utilities that are usually consumed by Helios Web itself or custom integrations.</p>
<div class="helios-api-directory">
<a class="helios-api-directory-item" href="AlphaMode/">
<span>symbol</span>
<strong>AlphaMode</strong>
<em>How figure colors represent alpha during export.</em>
</a>
<a class="helios-api-directory-item" href="AmbientOcclusionMode/">
<span>symbol</span>
<strong>AmbientOcclusionMode</strong>
<em>Screen-space ambient occlusion algorithm for shading the network.</em>
</a>
<a class="helios-api-directory-item" href="AmbientOcclusionQuality/">
<span>symbol</span>
<strong>AmbientOcclusionQuality</strong>
<em>Sampling quality for the ambient occlusion pass.</em>
</a>
<a class="helios-api-directory-item" href="applyCameraPose/">
<span>function</span>
<strong>applyCameraPose</strong>
<em>Apply a captured or merged pose to a renderer camera.</em>
</a>
<a class="helios-api-directory-item" href="base64ToUint8Array/">
<span>function</span>
<strong>base64ToUint8Array</strong>
<em>Decode base64-encoded binary colormap data.</em>
</a>
<a class="helios-api-directory-item" href="BehaviorId/">
<span>symbol</span>
<strong>BehaviorId</strong>
<em>Built-in behavior identifier accepted by `getBehavior()`.</em>
</a>
<a class="helios-api-directory-item" href="CameraProjection/">
<span>symbol</span>
<strong>CameraProjection</strong>
<em>Projection for the camera pose. Orthographic preserves apparent size with distance.</em>
</a>
<a class="helios-api-directory-item" href="CameraTransitionController/">
<span>class</span>
<strong>CameraTransitionController</strong>
<em>Time-based camera transition controller used by Helios camera animations.</em>
</a>
<a class="helios-api-directory-item" href="captureCameraPose/">
<span>function</span>
<strong>captureCameraPose</strong>
<em>Capture a renderer camera into a serializable pose object.</em>
</a>
<a class="helios-api-directory-item" href="colormaps/">
<span>symbol</span>
<strong>colormaps</strong>
<em>Built-in color map registry grouped by source collection.</em>
</a>
<a class="helios-api-directory-item" href="colormapToInterpolator/">
<span>function</span>
<strong>colormapToInterpolator</strong>
<em>Resolve a colormap to an interpolation function.</em>
</a>
<a class="helios-api-directory-item" href="colormapToScheme/">
<span>function</span>
<strong>colormapToScheme</strong>
<em>Resolve a colormap to a discrete color scheme.</em>
</a>
<a class="helios-api-directory-item" href="createCategoricalColormap/">
<span>function</span>
<strong>createCategoricalColormap</strong>
<em>Create a categorical palette from a colormap.</em>
</a>
<a class="helios-api-directory-item" href="createColormapScale/">
<span>function</span>
<strong>createColormapScale</strong>
<em>Create a numeric colormap scale.</em>
</a>
<a class="helios-api-directory-item" href="createDefaultMappers/">
<span>function</span>
<strong>createDefaultMappers</strong>
<em>Create the default node and edge mapper collections for a network.</em>
</a>
<a class="helios-api-directory-item" href="createFpsThrottle/">
<span>function</span>
<strong>createFpsThrottle</strong>
<em>Limit how often a control calls its handler while retaining the latest pending arguments.</em>
</a>
<a class="helios-api-directory-item" href="createPanelSchemaIndicator/">
<span>function</span>
<strong>createPanelSchemaIndicator</strong>
<em>Create a DOM indicator that reflects dirty status for a panel schema.</em>
</a>
<a class="helios-api-directory-item" href="createTooltipManager/">
<span>function</span>
<strong>createTooltipManager</strong>
<em>Attach text tooltips to controls. The returned manager owns their event listeners.</em>
</a>
<a class="helios-api-directory-item" href="createYawPitchQuaternion/">
<span>function</span>
<strong>createYawPitchQuaternion</strong>
<em>Build a normalized camera rotation quaternion from yaw and pitch angles.</em>
</a>
<a class="helios-api-directory-item" href="decodeColormapData/">
<span>function</span>
<strong>decodeColormapData</strong>
<em>Decode packed RGB colormap bytes into color tuples.</em>
</a>
<a class="helios-api-directory-item" href="DEFAULT_NODE_COLORMAP/">
<span>symbol</span>
<strong>DEFAULT_NODE_COLORMAP</strong>
<em>Default node colormap used by Helios when no explicit node color mapper is set.</em>
</a>
<a class="helios-api-directory-item" href="defineHeliosWebComponents/">
<span>function</span>
<strong>defineHeliosWebComponents</strong>
<em>Register Helios Web custom elements in a document or window.</em>
</a>
<a class="helios-api-directory-item" href="DensityComparisonMode/">
<span>symbol</span>
<strong>DensityComparisonMode</strong>
<em>How a density field is compared with a second field.</em>
</a>
<a class="helios-api-directory-item" href="DockSide/">
<span>symbol</span>
<strong>DockSide</strong>
<em>Side of the view on which interface panels are docked.</em>
</a>
<a class="helios-api-directory-item" href="EDGE_ARROW_HEADS/">
<span>symbol</span>
<strong>EDGE_ARROW_HEADS</strong>
<em>Ordered list of global head shapes: triangle, diamond and bar.</em>
</a>
<a class="helios-api-directory-item" href="EDGE_DECORATION_FLAGS/">
<span>symbol</span>
<strong>EDGE_DECORATION_FLAGS</strong>
<em>Per-edge bits for dashed shafts and arrowheads. Combine DASHED and ARROW with bitwise OR.</em>
</a>
<a class="helios-api-directory-item" href="EDGE_DECORATIONS/">
<span>symbol</span>
<strong>EDGE_DECORATIONS</strong>
<em>Ordered fixed edge styles for menus. For per-edge styles use EdgeDecoration.StateBits.</em>
</a>
<a class="helios-api-directory-item" href="EdgeArrowHead/">
<span>symbol</span>
<strong>EdgeArrowHead</strong>
<em>Shape at the target end of every arrow. Set it with `helios.edgeArrowHead()`.</em>
</a>
<a class="helios-api-directory-item" href="EdgeDecoration/">
<span>symbol</span>
<strong>EdgeDecoration</strong>
<em>Shaft and arrow style for straight edges. Use `ById` to cycle styles, or `StateBits` to assign dashed and arrow flags per edge.</em>
</a>
<a class="helios-api-directory-item" href="EdgeEndpoint/">
<span>symbol</span>
<strong>EdgeEndpoint</strong>
<em>Endpoint supplying a node attribute to an edge mapper.</em>
</a>
<a class="helios-api-directory-item" href="EdgeGeometry/">
<span>symbol</span>
<strong>EdgeGeometry</strong>
<em>Edge geometry to prepare with `helios.prewarm({ edgeGeometries })`. Quads can carry width, dashes and heads.</em>
</a>
<a class="helios-api-directory-item" href="EdgeRouting/">
<span>symbol</span>
<strong>EdgeRouting</strong>
<em>Parallel-edge routing modes for helios.edgeRouting(). Accepts the same strings directly.</em>
</a>
<a class="helios-api-directory-item" href="EdgeTransparencyMode/">
<span>symbol</span>
<strong>EdgeTransparencyMode</strong>
<em>Compositing mode for overlapping edges, selected with `helios.edgeTransparencyMode()`.</em>
</a>
<a class="helios-api-directory-item" href="ElementScope/">
<span>symbol</span>
<strong>ElementScope</strong>
<em>Graph element a mapper, filter or picking setting applies to.</em>
</a>
<a class="helios-api-directory-item" href="ensureDefaultStyles/">
<span>function</span>
<strong>ensureDefaultStyles</strong>
<em>Ensure the default Helios UI stylesheet is present in a document.</em>
</a>
<a class="helios-api-directory-item" href="FigureFormat/">
<span>symbol</span>
<strong>FigureFormat</strong>
<em>Image format for figure export. SVG produces a vector figure.</em>
</a>
<a class="helios-api-directory-item" href="FigurePreset/">
<span>symbol</span>
<strong>FigurePreset</strong>
<em>Built-in output size for figure export. Custom uses the supplied width and height.</em>
</a>
<a class="helios-api-directory-item" href="FigureSvgMode/">
<span>symbol</span>
<strong>FigureSvgMode</strong>
<em>SVG graph representation. Automatic exports editable geometry for 2D views with up to 10,000 nodes and edges combined. Hybrid embeds the rendered graph.</em>
</a>
<a class="helios-api-directory-item" href="FilterRuleType/">
<span>symbol</span>
<strong>FilterRuleType</strong>
<em>Kind of graph filter rule to evaluate.</em>
</a>
<a class="helios-api-directory-item" href="FILTERS_PANEL_SCHEMA/">
<span>symbol</span>
<strong>FILTERS_PANEL_SCHEMA</strong>
<em>Built-in state schema for the Filters panel.</em>
</a>
<a class="helios-api-directory-item" href="FilterScope/">
<span>symbol</span>
<strong>FilterScope</strong>
<em>Whether a graph filter affects rendering alone or both rendering and layout.</em>
</a>
<a class="helios-api-directory-item" href="ForceModel/">
<span>symbol</span>
<strong>ForceModel</strong>
<em>Force model used by the GPU layout for ordinary networks or UMAP neighborhoods.</em>
</a>
<a class="helios-api-directory-item" href="HeliosMode/">
<span>symbol</span>
<strong>HeliosMode</strong>
<em>Dimension of the network view, passed as the constructor’s `mode` option or to `setMode()`.</em>
</a>
<a class="helios-api-directory-item" href="HeliosUI/">
<span>class</span>
<strong>HeliosUI</strong>
<em>Optional built-in control surface for a Helios visualization.</em>
</a>
<a class="helios-api-directory-item" href="HeliosUIPanelName/">
<span>symbol</span>
<strong>HeliosUIPanelName</strong>
<em>Built-in panel name accepted by the UI’s panels option.</em>
</a>
<a class="helios-api-directory-item" href="humanizeControlLabel/">
<span>function</span>
<strong>humanizeControlLabel</strong>
<em>Convert a state key or control identifier into a display label.</em>
</a>
<a class="helios-api-directory-item" href="InteractionPolicy/">
<span>symbol</span>
<strong>InteractionPolicy</strong>
<em>Three-way switch for options that support automatic behavior or an explicit on or off setting.</em>
</a>
<a class="helios-api-directory-item" href="InterfaceMode/">
<span>symbol</span>
<strong>InterfaceMode</strong>
<em>Responsive mode for the Helios interface.</em>
</a>
<a class="helios-api-directory-item" href="InterpolationDurationMode/">
<span>symbol</span>
<strong>InterpolationDurationMode</strong>
<em>How the position interpolator chooses the duration of a transition between layout updates.</em>
</a>
<a class="helios-api-directory-item" href="LabelFontStyle/">
<span>symbol</span>
<strong>LabelFontStyle</strong>
<em>CSS slants supported by the label style channel.</em>
</a>
<a class="helios-api-directory-item" href="LabelMapperChannel/">
<span>symbol</span>
<strong>LabelMapperChannel</strong>
<em>Appearance channels for `helios.labelMapper.channel(...)`. A size or outline width is expressed in CSS pixels. Each value also works as a plain string.</em>
</a>
<a class="helios-api-directory-item" href="LabelMode/">
<span>symbol</span>
<strong>LabelMode</strong>
<em>Nodes eligible for labels. SelectedOnly labels selected nodes, Auto considers other visible nodes, and Off disables the regular labels.</em>
</a>
<a class="helios-api-directory-item" href="LabelOutlineColor/">
<span>symbol</span>
<strong>LabelOutlineColor</strong>
<em>Automatic outline color for label settings, state overrides and the outlineColor mapper.</em>
</a>
<a class="helios-api-directory-item" href="LabelPreset/">
<span>symbol</span>
<strong>LabelPreset</strong>
<em>Preset for label stability or responsiveness. Use it in the options passed to `helios.labels()`.</em>
</a>
<a class="helios-api-directory-item" href="LABELS_PANEL_SCHEMA/">
<span>symbol</span>
<strong>LABELS_PANEL_SCHEMA</strong>
<em>Built-in state schema for the Labels panel.</em>
</a>
<a class="helios-api-directory-item" href="LAYOUT_PANEL_SCHEMA/">
<span>symbol</span>
<strong>LAYOUT_PANEL_SCHEMA</strong>
<em>Built-in state schema for the Layout panel.</em>
</a>
<a class="helios-api-directory-item" href="LayoutType/">
<span>symbol</span>
<strong>LayoutType</strong>
<em>Built-in layout implementation. Static keeps node coordinates fixed.</em>
</a>
<a class="helios-api-directory-item" href="LegendChannel/">
<span>symbol</span>
<strong>LegendChannel</strong>
<em>Visual channel used as a key in legend title and placement settings.</em>
</a>
<a class="helios-api-directory-item" href="LegendClickAction/">
<span>symbol</span>
<strong>LegendClickAction</strong>
<em>Interaction triggered by clicking a categorical legend entry.</em>
</a>
<a class="helios-api-directory-item" href="LEGENDS_PANEL_SCHEMA/">
<span>symbol</span>
<strong>LEGENDS_PANEL_SCHEMA</strong>
<em>Built-in state schema for the Legends panel.</em>
</a>
<a class="helios-api-directory-item" href="LogSliderControls/">
<span>class</span>
<strong>LogSliderControls</strong>
<em>A logarithmic slider paired with a numeric input. Append `element` to a panel and call `destroy()` when removing the control.</em>
</a>
<a class="helios-api-directory-item" href="MAPPERS_PANEL_SCHEMA/">
<span>symbol</span>
<strong>MAPPERS_PANEL_SCHEMA</strong>
<em>Built-in state schema for the Mappers panel.</em>
</a>
<a class="helios-api-directory-item" href="MapperTransform/">
<span>symbol</span>
<strong>MapperTransform</strong>
<em>Built-in transform for numeric mapper inputs. Percentile and Quantile use the rank of the input.</em>
</a>
<a class="helios-api-directory-item" href="MapperType/">
<span>symbol</span>
<strong>MapperType</strong>
<em>Mapping rule for a visual channel, such as a constant color, a scaled attribute or a value taken from an edge endpoint.</em>
</a>
<a class="helios-api-directory-item" href="mergeCameraPose/">
<span>function</span>
<strong>mergeCameraPose</strong>
<em>Merge a partial camera pose into an existing pose.</em>
</a>
<a class="helios-api-directory-item" href="NetworkFormat/">
<span>symbol</span>
<strong>NetworkFormat</strong>
<em>Network file encoding accepted by the network loading API.</em>
</a>
<a class="helios-api-directory-item" href="NODE_SHAPES/">
<span>symbol</span>
<strong>NODE_SHAPES</strong>
<em>The array index is the stored shape code. Append new variants to preserve existing codes.</em>
</a>
<a class="helios-api-directory-item" href="NodeShape/">
<span>symbol</span>
<strong>NodeShape</strong>
<em>Contour for rendered nodes. Use `ById` to cycle through the seven shapes by node ID.</em>
</a>
<a class="helios-api-directory-item" href="normalizePanelSchema/">
<span>function</span>
<strong>normalizePanelSchema</strong>
<em>Normalize a panel schema into the canonical shape used by Helios UI panels.</em>
</a>
<a class="helios-api-directory-item" href="PanelGroup/">
<span>symbol</span>
<strong>PanelGroup</strong>
<em>Named panel groups accepted by the UI’s panels option. Individual panels can also be selected by name.</em>
</a>
<a class="helios-api-directory-item" href="panelSchemaKeys/">
<span>function</span>
<strong>panelSchemaKeys</strong>
<em>Return all state keys referenced by a panel schema.</em>
</a>
<a class="helios-api-directory-item" href="panelSchemaSectionKeys/">
<span>function</span>
<strong>panelSchemaSectionKeys</strong>
<em>Return all state keys referenced by one panel schema section.</em>
</a>
<a class="helios-api-directory-item" href="panelSchemaSectionStatus/">
<span>function</span>
<strong>panelSchemaSectionStatus</strong>
<em>Compute the dirty status for one panel schema section.</em>
</a>
<a class="helios-api-directory-item" href="panelSchemaStatus/">
<span>function</span>
<strong>panelSchemaStatus</strong>
<em>Compute the dirty status for a full panel schema.</em>
</a>
<a class="helios-api-directory-item" href="PanelStack/">
<span>class</span>
<strong>PanelStack</strong>
<em>Collapsible stack of UI subpanels used by the optional Helios UI.</em>
</a>
<a class="helios-api-directory-item" href="PortableNetworkOutputFormat/">
<span>symbol</span>
<strong>PortableNetworkOutputFormat</strong>
<em>JavaScript representation to return when saving a network.</em>
</a>
<a class="helios-api-directory-item" href="PositionSource/">
<span>symbol</span>
<strong>PositionSource</strong>
<em>Where to read node positions, from the network attribute or the active position delegate.</em>
</a>
<a class="helios-api-directory-item" href="PowerPreference/">
<span>symbol</span>
<strong>PowerPreference</strong>
<em>Power preference to pass to the browser when Helios requests a graphics device.</em>
</a>
<a class="helios-api-directory-item" href="RendererBackend/">
<span>symbol</span>
<strong>RendererBackend</strong>
<em>Rendering backend requested at construction. Auto lets Helios choose an available backend.</em>
</a>
<a class="helios-api-directory-item" href="resolvePanelItemLabel/">
<span>function</span>
<strong>resolvePanelItemLabel</strong>
<em>Resolve the display label for a panel schema item.</em>
</a>
<a class="helios-api-directory-item" href="SCENE_PANEL_SCHEMA/">
<span>symbol</span>
<strong>SCENE_PANEL_SCHEMA</strong>
<em>Built-in state schema for the Scene panel.</em>
</a>
<a class="helios-api-directory-item" href="SelectedEdgeDirection/">
<span>symbol</span>
<strong>SelectedEdgeDirection</strong>
<em>Which edges inherit the selected style from their endpoints on directed networks. Both is the default. Outgoing tests the source node and Incoming tests the target.</em>
</a>
<a class="helios-api-directory-item" href="SELECTION_PANEL_SCHEMA/">
<span>symbol</span>
<strong>SELECTION_PANEL_SCHEMA</strong>
<em>Built-in state schema for the Selection panel.</em>
</a>
<a class="helios-api-directory-item" href="SelectionMode/">
<span>symbol</span>
<strong>SelectionMode</strong>
<em>How to combine node or edge IDs with the current selection.</em>
</a>
<a class="helios-api-directory-item" href="StringFilterOperator/">
<span>symbol</span>
<strong>StringFilterOperator</strong>
<em>Matching operation for a string filter. Regex treats the pattern as a regular expression.</em>
</a>
<a class="helios-api-directory-item" href="TabbedPanel/">
<span>class</span>
<strong>TabbedPanel</strong>
<em>Small tabbed panel primitive used by the optional Helios UI.</em>
</a>
<a class="helios-api-directory-item" href="Theme/">
<span>symbol</span>
<strong>Theme</strong>
<em>Built-in color theme for the Helios interface.</em>
</a>
<a class="helios-api-directory-item" href="TwoHandleRange/">
<span>class</span>
<strong>TwoHandleRange</strong>
<em>A slider with separate lower and upper bounds. Drag either handle, or drag the selected interval when range dragging is enabled.</em>
</a>
</div>



## Typed Reference

The docs build emits a structured typed reference at [`../reference.json`](../reference.json) from source exports and code annotations. TypeScript declaration files are downstream artifacts and are not used as an API documentation source.

## Annotation Coverage Notes

Top-level public exports without source summaries:

- No unannotated public exports detected.

Primary public class members currently using generated fallback descriptions:

- No generated member-summary fallbacks detected.
