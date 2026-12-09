
# Internal

<p class="helios-api-back"><a href="index.md">Back to Helios Web API</a></p>

Advanced exported utilities that are usually consumed by Helios Web itself or custom integrations.



<div class="helios-api-directory">
<a class="helios-api-directory-item" href="../AlphaMode/">
<span>symbol</span>
<strong>AlphaMode</strong>
<em>How figure colors represent alpha during export.</em>
</a>
<a class="helios-api-directory-item" href="../AmbientOcclusionMode/">
<span>symbol</span>
<strong>AmbientOcclusionMode</strong>
<em>Screen-space ambient occlusion algorithm for shading the network.</em>
</a>
<a class="helios-api-directory-item" href="../AmbientOcclusionQuality/">
<span>symbol</span>
<strong>AmbientOcclusionQuality</strong>
<em>Sampling quality for the ambient occlusion pass.</em>
</a>
<a class="helios-api-directory-item" href="../applyCameraPose/">
<span>function</span>
<strong>applyCameraPose</strong>
<em>Apply a captured or merged pose to a renderer camera.</em>
</a>
<a class="helios-api-directory-item" href="../base64ToUint8Array/">
<span>function</span>
<strong>base64ToUint8Array</strong>
<em>Decode base64-encoded binary colormap data.</em>
</a>
<a class="helios-api-directory-item" href="../BehaviorId/">
<span>symbol</span>
<strong>BehaviorId</strong>
<em>Built-in behavior identifier accepted by `getBehavior()`.</em>
</a>
<a class="helios-api-directory-item" href="../CameraProjection/">
<span>symbol</span>
<strong>CameraProjection</strong>
<em>Projection for the camera pose. Orthographic preserves apparent size with distance.</em>
</a>
<a class="helios-api-directory-item" href="../CameraTransitionController/">
<span>class</span>
<strong>CameraTransitionController</strong>
<em>Time-based camera transition controller used by Helios camera animations.</em>
</a>
<a class="helios-api-directory-item" href="../captureCameraPose/">
<span>function</span>
<strong>captureCameraPose</strong>
<em>Capture a renderer camera into a serializable pose object.</em>
</a>
<a class="helios-api-directory-item" href="../colormaps/">
<span>symbol</span>
<strong>colormaps</strong>
<em>Built-in color map registry grouped by source collection.</em>
</a>
<a class="helios-api-directory-item" href="../colormapToInterpolator/">
<span>function</span>
<strong>colormapToInterpolator</strong>
<em>Resolve a colormap to an interpolation function.</em>
</a>
<a class="helios-api-directory-item" href="../colormapToScheme/">
<span>function</span>
<strong>colormapToScheme</strong>
<em>Resolve a colormap to a discrete color scheme.</em>
</a>
<a class="helios-api-directory-item" href="../createCategoricalColormap/">
<span>function</span>
<strong>createCategoricalColormap</strong>
<em>Create a categorical palette from a colormap.</em>
</a>
<a class="helios-api-directory-item" href="../createColormapScale/">
<span>function</span>
<strong>createColormapScale</strong>
<em>Create a numeric colormap scale.</em>
</a>
<a class="helios-api-directory-item" href="../createDefaultMappers/">
<span>function</span>
<strong>createDefaultMappers</strong>
<em>Create the default node and edge mapper collections for a network.</em>
</a>
<a class="helios-api-directory-item" href="../createFpsThrottle/">
<span>function</span>
<strong>createFpsThrottle</strong>
<em>Limit how often a control calls its handler while retaining the latest pending arguments.</em>
</a>
<a class="helios-api-directory-item" href="../createPanelSchemaIndicator/">
<span>function</span>
<strong>createPanelSchemaIndicator</strong>
<em>Create a DOM indicator that reflects dirty status for a panel schema.</em>
</a>
<a class="helios-api-directory-item" href="../createTooltipManager/">
<span>function</span>
<strong>createTooltipManager</strong>
<em>Attach text tooltips to controls. The returned manager owns their event listeners.</em>
</a>
<a class="helios-api-directory-item" href="../createYawPitchQuaternion/">
<span>function</span>
<strong>createYawPitchQuaternion</strong>
<em>Build a normalized camera rotation quaternion from yaw and pitch angles.</em>
</a>
<a class="helios-api-directory-item" href="../decodeColormapData/">
<span>function</span>
<strong>decodeColormapData</strong>
<em>Decode packed RGB colormap bytes into color tuples.</em>
</a>
<a class="helios-api-directory-item" href="../DEFAULT_NODE_COLORMAP/">
<span>symbol</span>
<strong>DEFAULT_NODE_COLORMAP</strong>
<em>Default node colormap used by Helios when no explicit node color mapper is set.</em>
</a>
<a class="helios-api-directory-item" href="../defineHeliosWebComponents/">
<span>function</span>
<strong>defineHeliosWebComponents</strong>
<em>Register Helios Web custom elements in a document or window.</em>
</a>
<a class="helios-api-directory-item" href="../DensityComparisonMode/">
<span>symbol</span>
<strong>DensityComparisonMode</strong>
<em>How a density field is compared with a second field.</em>
</a>
<a class="helios-api-directory-item" href="../DockSide/">
<span>symbol</span>
<strong>DockSide</strong>
<em>Side of the view on which interface panels are docked.</em>
</a>
<a class="helios-api-directory-item" href="../EDGE_ARROW_HEADS/">
<span>symbol</span>
<strong>EDGE_ARROW_HEADS</strong>
<em>Ordered list of global head shapes: triangle, diamond and bar.</em>
</a>
<a class="helios-api-directory-item" href="../EDGE_DECORATION_FLAGS/">
<span>symbol</span>
<strong>EDGE_DECORATION_FLAGS</strong>
<em>Per-edge bits for dashed shafts and arrowheads. Combine DASHED and ARROW with bitwise OR.</em>
</a>
<a class="helios-api-directory-item" href="../EDGE_DECORATIONS/">
<span>symbol</span>
<strong>EDGE_DECORATIONS</strong>
<em>Ordered fixed edge styles for menus. For per-edge styles use EdgeDecoration.StateBits.</em>
</a>
<a class="helios-api-directory-item" href="../EdgeArrowHead/">
<span>symbol</span>
<strong>EdgeArrowHead</strong>
<em>Shape at the target end of every arrow. Set it with `helios.edgeArrowHead()`.</em>
</a>
<a class="helios-api-directory-item" href="../EdgeDecoration/">
<span>symbol</span>
<strong>EdgeDecoration</strong>
<em>Shaft and arrow style for straight edges. Use `ById` to cycle styles, or `StateBits` to assign dashed and arrow flags per edge.</em>
</a>
<a class="helios-api-directory-item" href="../EdgeEndpoint/">
<span>symbol</span>
<strong>EdgeEndpoint</strong>
<em>Endpoint supplying a node attribute to an edge mapper.</em>
</a>
<a class="helios-api-directory-item" href="../EdgeGeometry/">
<span>symbol</span>
<strong>EdgeGeometry</strong>
<em>Edge geometry to prepare with `helios.prewarm({ edgeGeometries })`. Quads can carry width, dashes and heads.</em>
</a>
<a class="helios-api-directory-item" href="../EdgeRouting/">
<span>symbol</span>
<strong>EdgeRouting</strong>
<em>Parallel-edge routing modes for helios.edgeRouting(). Accepts the same strings directly.</em>
</a>
<a class="helios-api-directory-item" href="../EdgeTransparencyMode/">
<span>symbol</span>
<strong>EdgeTransparencyMode</strong>
<em>Compositing mode for overlapping edges, selected with `helios.edgeTransparencyMode()`.</em>
</a>
<a class="helios-api-directory-item" href="../ElementScope/">
<span>symbol</span>
<strong>ElementScope</strong>
<em>Graph element a mapper, filter or picking setting applies to.</em>
</a>
<a class="helios-api-directory-item" href="../ensureDefaultStyles/">
<span>function</span>
<strong>ensureDefaultStyles</strong>
<em>Ensure the default Helios UI stylesheet is present in a document.</em>
</a>
<a class="helios-api-directory-item" href="../FigureFormat/">
<span>symbol</span>
<strong>FigureFormat</strong>
<em>Image format for figure export. SVG produces a vector figure.</em>
</a>
<a class="helios-api-directory-item" href="../FigurePreset/">
<span>symbol</span>
<strong>FigurePreset</strong>
<em>Built-in output size for figure export. Custom uses the supplied width and height.</em>
</a>
<a class="helios-api-directory-item" href="../FigureSvgMode/">
<span>symbol</span>
<strong>FigureSvgMode</strong>
<em>SVG graph representation. Automatic exports editable geometry for 2D views with up to 10,000 nodes and edges combined. Hybrid embeds the rendered graph.</em>
</a>
<a class="helios-api-directory-item" href="../FilterRuleType/">
<span>symbol</span>
<strong>FilterRuleType</strong>
<em>Kind of graph filter rule to evaluate.</em>
</a>
<a class="helios-api-directory-item" href="../FILTERS_PANEL_SCHEMA/">
<span>symbol</span>
<strong>FILTERS_PANEL_SCHEMA</strong>
<em>Built-in state schema for the Filters panel.</em>
</a>
<a class="helios-api-directory-item" href="../FilterScope/">
<span>symbol</span>
<strong>FilterScope</strong>
<em>Whether a graph filter affects rendering alone or both rendering and layout.</em>
</a>
<a class="helios-api-directory-item" href="../ForceModel/">
<span>symbol</span>
<strong>ForceModel</strong>
<em>Force model used by the GPU layout for ordinary networks or UMAP neighborhoods.</em>
</a>
<a class="helios-api-directory-item" href="../HeliosMode/">
<span>symbol</span>
<strong>HeliosMode</strong>
<em>Dimension of the network view, passed as the constructor’s `mode` option or to `setMode()`.</em>
</a>
<a class="helios-api-directory-item" href="../HeliosUI/">
<span>class</span>
<strong>HeliosUI</strong>
<em>Optional built-in control surface for a Helios visualization.</em>
</a>
<a class="helios-api-directory-item" href="../HeliosUIPanelName/">
<span>symbol</span>
<strong>HeliosUIPanelName</strong>
<em>Built-in panel name accepted by the UI’s panels option.</em>
</a>
<a class="helios-api-directory-item" href="../humanizeControlLabel/">
<span>function</span>
<strong>humanizeControlLabel</strong>
<em>Convert a state key or control identifier into a display label.</em>
</a>
<a class="helios-api-directory-item" href="../InteractionPolicy/">
<span>symbol</span>
<strong>InteractionPolicy</strong>
<em>Three-way switch for options that support automatic behavior or an explicit on or off setting.</em>
</a>
<a class="helios-api-directory-item" href="../InterfaceMode/">
<span>symbol</span>
<strong>InterfaceMode</strong>
<em>Responsive mode for the Helios interface.</em>
</a>
<a class="helios-api-directory-item" href="../InterpolationDurationMode/">
<span>symbol</span>
<strong>InterpolationDurationMode</strong>
<em>How the position interpolator chooses the duration of a transition between layout updates.</em>
</a>
<a class="helios-api-directory-item" href="../LabelFontStyle/">
<span>symbol</span>
<strong>LabelFontStyle</strong>
<em>CSS slants supported by the label style channel.</em>
</a>
<a class="helios-api-directory-item" href="../LabelMapperChannel/">
<span>symbol</span>
<strong>LabelMapperChannel</strong>
<em>Appearance channels for `helios.labelMapper.channel(...)`. A size or outline width is expressed in CSS pixels. Each value also works as a plain string.</em>
</a>
<a class="helios-api-directory-item" href="../LabelMode/">
<span>symbol</span>
<strong>LabelMode</strong>
<em>Nodes eligible for labels. SelectedOnly labels selected nodes, Auto considers other visible nodes, and Off disables the regular labels.</em>
</a>
<a class="helios-api-directory-item" href="../LabelOutlineColor/">
<span>symbol</span>
<strong>LabelOutlineColor</strong>
<em>Automatic outline color for label settings, state overrides and the outlineColor mapper.</em>
</a>
<a class="helios-api-directory-item" href="../LabelPreset/">
<span>symbol</span>
<strong>LabelPreset</strong>
<em>Preset for label stability or responsiveness. Use it in the options passed to `helios.labels()`.</em>
</a>
<a class="helios-api-directory-item" href="../LABELS_PANEL_SCHEMA/">
<span>symbol</span>
<strong>LABELS_PANEL_SCHEMA</strong>
<em>Built-in state schema for the Labels panel.</em>
</a>
<a class="helios-api-directory-item" href="../LAYOUT_PANEL_SCHEMA/">
<span>symbol</span>
<strong>LAYOUT_PANEL_SCHEMA</strong>
<em>Built-in state schema for the Layout panel.</em>
</a>
<a class="helios-api-directory-item" href="../LayoutType/">
<span>symbol</span>
<strong>LayoutType</strong>
<em>Built-in layout implementation. Static keeps node coordinates fixed.</em>
</a>
<a class="helios-api-directory-item" href="../LegendChannel/">
<span>symbol</span>
<strong>LegendChannel</strong>
<em>Visual channel used as a key in legend title and placement settings.</em>
</a>
<a class="helios-api-directory-item" href="../LegendClickAction/">
<span>symbol</span>
<strong>LegendClickAction</strong>
<em>Interaction triggered by clicking a categorical legend entry.</em>
</a>
<a class="helios-api-directory-item" href="../LEGENDS_PANEL_SCHEMA/">
<span>symbol</span>
<strong>LEGENDS_PANEL_SCHEMA</strong>
<em>Built-in state schema for the Legends panel.</em>
</a>
<a class="helios-api-directory-item" href="../LogSliderControls/">
<span>class</span>
<strong>LogSliderControls</strong>
<em>A logarithmic slider paired with a numeric input. Append `element` to a panel and call `destroy()` when removing the control.</em>
</a>
<a class="helios-api-directory-item" href="../MAPPERS_PANEL_SCHEMA/">
<span>symbol</span>
<strong>MAPPERS_PANEL_SCHEMA</strong>
<em>Built-in state schema for the Mappers panel.</em>
</a>
<a class="helios-api-directory-item" href="../MapperTransform/">
<span>symbol</span>
<strong>MapperTransform</strong>
<em>Built-in transform for numeric mapper inputs. Percentile and Quantile use the rank of the input.</em>
</a>
<a class="helios-api-directory-item" href="../MapperType/">
<span>symbol</span>
<strong>MapperType</strong>
<em>Mapping rule for a visual channel, such as a constant color, a scaled attribute or a value taken from an edge endpoint.</em>
</a>
<a class="helios-api-directory-item" href="../mergeCameraPose/">
<span>function</span>
<strong>mergeCameraPose</strong>
<em>Merge a partial camera pose into an existing pose.</em>
</a>
<a class="helios-api-directory-item" href="../NetworkFormat/">
<span>symbol</span>
<strong>NetworkFormat</strong>
<em>Network file encoding accepted by the network loading API.</em>
</a>
<a class="helios-api-directory-item" href="../NODE_SHAPES/">
<span>symbol</span>
<strong>NODE_SHAPES</strong>
<em>The array index is the stored shape code. Append new variants to preserve existing codes.</em>
</a>
<a class="helios-api-directory-item" href="../NodeShape/">
<span>symbol</span>
<strong>NodeShape</strong>
<em>Contour for rendered nodes. Use `ById` to cycle through the seven shapes by node ID.</em>
</a>
<a class="helios-api-directory-item" href="../normalizePanelSchema/">
<span>function</span>
<strong>normalizePanelSchema</strong>
<em>Normalize a panel schema into the canonical shape used by Helios UI panels.</em>
</a>
<a class="helios-api-directory-item" href="../PanelGroup/">
<span>symbol</span>
<strong>PanelGroup</strong>
<em>Named panel groups accepted by the UI’s panels option. Individual panels can also be selected by name.</em>
</a>
<a class="helios-api-directory-item" href="../panelSchemaKeys/">
<span>function</span>
<strong>panelSchemaKeys</strong>
<em>Return all state keys referenced by a panel schema.</em>
</a>
<a class="helios-api-directory-item" href="../panelSchemaSectionKeys/">
<span>function</span>
<strong>panelSchemaSectionKeys</strong>
<em>Return all state keys referenced by one panel schema section.</em>
</a>
<a class="helios-api-directory-item" href="../panelSchemaSectionStatus/">
<span>function</span>
<strong>panelSchemaSectionStatus</strong>
<em>Compute the dirty status for one panel schema section.</em>
</a>
<a class="helios-api-directory-item" href="../panelSchemaStatus/">
<span>function</span>
<strong>panelSchemaStatus</strong>
<em>Compute the dirty status for a full panel schema.</em>
</a>
<a class="helios-api-directory-item" href="../PanelStack/">
<span>class</span>
<strong>PanelStack</strong>
<em>Collapsible stack of UI subpanels used by the optional Helios UI.</em>
</a>
<a class="helios-api-directory-item" href="../PortableNetworkOutputFormat/">
<span>symbol</span>
<strong>PortableNetworkOutputFormat</strong>
<em>JavaScript representation to return when saving a network.</em>
</a>
<a class="helios-api-directory-item" href="../PositionSource/">
<span>symbol</span>
<strong>PositionSource</strong>
<em>Where to read node positions, from the network attribute or the active position delegate.</em>
</a>
<a class="helios-api-directory-item" href="../PowerPreference/">
<span>symbol</span>
<strong>PowerPreference</strong>
<em>Power preference to pass to the browser when Helios requests a graphics device.</em>
</a>
<a class="helios-api-directory-item" href="../RendererBackend/">
<span>symbol</span>
<strong>RendererBackend</strong>
<em>Rendering backend requested at construction. Auto lets Helios choose an available backend.</em>
</a>
<a class="helios-api-directory-item" href="../resolvePanelItemLabel/">
<span>function</span>
<strong>resolvePanelItemLabel</strong>
<em>Resolve the display label for a panel schema item.</em>
</a>
<a class="helios-api-directory-item" href="../SCENE_PANEL_SCHEMA/">
<span>symbol</span>
<strong>SCENE_PANEL_SCHEMA</strong>
<em>Built-in state schema for the Scene panel.</em>
</a>
<a class="helios-api-directory-item" href="../SelectedEdgeDirection/">
<span>symbol</span>
<strong>SelectedEdgeDirection</strong>
<em>Which edges inherit the selected style from their endpoints on directed networks. Both is the default. Outgoing tests the source node and Incoming tests the target.</em>
</a>
<a class="helios-api-directory-item" href="../SELECTION_PANEL_SCHEMA/">
<span>symbol</span>
<strong>SELECTION_PANEL_SCHEMA</strong>
<em>Built-in state schema for the Selection panel.</em>
</a>
<a class="helios-api-directory-item" href="../SelectionMode/">
<span>symbol</span>
<strong>SelectionMode</strong>
<em>How to combine node or edge IDs with the current selection.</em>
</a>
<a class="helios-api-directory-item" href="../StringFilterOperator/">
<span>symbol</span>
<strong>StringFilterOperator</strong>
<em>Matching operation for a string filter. Regex treats the pattern as a regular expression.</em>
</a>
<a class="helios-api-directory-item" href="../TabbedPanel/">
<span>class</span>
<strong>TabbedPanel</strong>
<em>Small tabbed panel primitive used by the optional Helios UI.</em>
</a>
<a class="helios-api-directory-item" href="../Theme/">
<span>symbol</span>
<strong>Theme</strong>
<em>Built-in color theme for the Helios interface.</em>
</a>
<a class="helios-api-directory-item" href="../TwoHandleRange/">
<span>class</span>
<strong>TwoHandleRange</strong>
<em>A slider with separate lower and upper bounds. Drag either handle, or drag the selected interval when range dragging is enabled.</em>
</a>
</div>
