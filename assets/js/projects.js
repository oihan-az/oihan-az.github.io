// One entry per project. Dates drive sorting. A single year means the month is unknown.
// Media paths are relative to assets/images. The first file is the main gallery image.
const projects = (() => {
  const git = 'https://github.com/oihan-az/';
  const omega = git+'ographics';
  const moduleUrl = omega+'/tree/main/projects/';
  const docs = 'https://oihan-az.github.io/ographics/';
  const acceleration = git+'AccelerationDataStructures';
  const ray = git+'CPU-RayTracer-PhotonMapper';
  const files=(folder, names, ext='webp')=>names.split('|').map(s=>folder+'/'+s+'.'+ext);
  const component = {family:'Omega',start:'2026-08',date:'present',type:'Independent',team:'Solo'};
  const study = {type:'Academic',team:'Solo'};
  const spatial = {...study,start:'2025-01',date:'2025-04',categories:['Rendering','Algorithms','Physics'],tech:['C++'],links:{'Source code':acceleration}};
  const offline = {...study,date:'2025-11',categories:['Rendering','Algorithms'],tech:['C++'],links:{'Source code':ray,'Photon mapping paper':'assets/docs/RayTracerCPU/Report.pdf'}};
  const space=names=>files('AccStructs',names,'png');
  return [
    {...component,id:'rendering',title:'Omega Rendering Framework',short:'Rendering Framework',icon:'layers',
      categories:['Rendering','Engine development'],tech:['C++','Vulkan'],
      summary:'Three C++ graphics libraries for GPU programming, render graph scheduling and pipeline composition.',
      libraries:[
        {name:'OGFX',url:moduleUrl+'ogfx',description:'An API-independent hardware interface with a Vulkan backend for rasterization, compute and hardware ray tracing.'},
        {name:'ORenderGraph',url:moduleUrl+'orendergraph',description:'Derives pass dependencies from resource access, schedules GPU work and inserts synchronization barriers.'},
        {name:'ORenderer',url:moduleUrl+'orenderer',description:'Combines reusable rendering features into pipelines and coordinates frame execution and GPU profiling.'}
      ],links:{'Framework docs':docs+'rendering/index.html','Omega docs':docs}},
    {...component,id:'modules',title:'Omega Rendering Modules',short:'Rendering Modules',icon:'modules',
      categories:['Rendering'],tech:['C++','Vulkan','HLSL'],
      summary:'Physically based rendering for real-time scenes, materials and mesh previews.',
      modules:[{name:'Physically Based Rendering (PBR)',key:'pbr',url:moduleUrl+'omega_graphics_modules/omega_pbr'}],
      links:{'Rendering modules':docs+'rendering/modules.html','PBR docs':docs+'pbr/index.html'}},
    {...component,id:'engine',title:'Omega Engine',short:'Engine',icon:'box',
      categories:['Engine development','Systems'],tech:['C++','CMake'],
      summary:'A modular runtime with a sparse-set ECS, scene serialization and asynchronous asset streaming.',
      links:{'Source code':moduleUrl+'omega_engine','Repository':omega}},
    {...component,id:'editor',title:'Omega Editor',short:'Editor',icon:'panels',
      categories:['Tools','Engine development'],tech:['C++','Vulkan','CMake'],
      summary:'A scene editor with live rendering controls, asset inspection and CPU and GPU profiling.',
      links:{'Source code':moduleUrl+'omega_editor','Repository':omega}},
    {id:'model',
      captions:'Car paint and reflections|Audio equipment|Helmet|Material test spheres|Directional shadows'.split('|'),
      title:'3D Model Inspector',type:'Independent',team:'Solo',start:'2025-04',date:'2026-09',
      categories:['Rendering','Tools'],tech:['C++','Vulkan'],
      summary:'A Vulkan viewer for inspecting materials under different lighting conditions.',
      media:files('ModelInspector','car|music|helmet|spheres|spheres_shadow'),links:{'Source code':git+'3DModelInspector'}},
    {...study,id:'ocean',
      captions:'Ship on the ocean surface|Wave animation|Distant horizon|Surface reflections|Lighting and atmosphere|Waterline view|Underwater view|Calm morning|Stormy night|Displacement map|Normal map'.split('|'),
      title:'Infinite Ocean Surface',start:'2026-03',date:'2026-04',
      categories:['Rendering','Simulation'],tech:['C++','OpenGL','GLSL'],
      summary:'An adaptive ocean surface with procedural waves and above- and below-water views.',
      sections:[
        ['Projected grid','The mesh follows the camera. Projecting the grid into the view frustum concentrates vertices near the viewer while keeping distant water coarser.'],
        ['Wave synthesis','OpenGL compute shaders generate tileable wave textures over a small domain. Reusing these textures across the surface extends the waves to the horizon.'],
        ['Above and below the surface','Atmospheric effects and water shading support both viewpoints. The gallery includes lighting presets and the displacement and normal maps used to shape the surface.']
      ],
      media:['InfiniteOcean/ship_comp.webp','InfiniteOcean/Animation.webm',...files('InfiniteOcean','realistic_far_view|realistic|all_enhancements|all_enhancements_above_water_under_water|all_enhancements_under_water_under_water|preset_calm_morning|preset_stormy_night|displacementMap|normalMap')],links:{'Ocean rendering paper':'assets/docs/InfiniteOcean/Report.pdf'}},
    {...study,id:'deferred',
      captions:'Final lighting|Deferred buffers|Diffuse color|Surface normals|Depth buffer|Specular response|Ambient occlusion|Occlusion applied|Cascade regions|Directional shadows|Decal projection|Projected decals|Bloom buffer|Bloom applied'.split('|'),
      title:'Deferred Rendering Engine',start:'2026-01',date:'2026-04',
      categories:['Rendering','Engine development'],tech:['C++','OpenGL','GLSL'],
      summary:'A deferred OpenGL renderer with light volumes, cascaded shadows and screen-space effects.',
      media:files('DeferredEngine','Shaded|Deferred|Diffuse|Normals|Depth|Spec|AO|AO_Shaded|Cascades|CascadedShadows|DecalsProj|Decals|Bloom|Bloom_Shaded'),links:{'Source code':git+'DeferredRenderingEngine'}},
    {...offline,id:'ray',
      captions:'Glass and transmission|Monte Carlo rendering|Glass inside a box|Glass bunny|Roughness study|Material study|Box lighting|Direct lighting'.split('|'),
      title:'CPU Ray Tracer',
      summary:'A Monte Carlo renderer for studying light transport, reflection and transmission.',
      media:files('RayTracerCPU','A4_Suzanne_s100|FinalRender_MonteCarlo|A4_Box_Transmission_s100|A4_BunnyGlass_Transmission_s500|A3_Box_r0|A3_s100|A2_Box_s100|A2_s100'),related:['photons']},
    {...offline,id:'photons',
      captions:'Caustics through glass|Water caustics|Photon mapping|Cone filter|Refraction at an index of 1.1'.split('|'),
      title:'CPU Photon Mapper',
      summary:'Global illumination and focused caustics from light passing through curved surfaces.',
      media:files('RayTracerCPU/PhotonMapping','dragon|WaterBox|FinalRender|ConeFilter_K_1|Egg_ior_1.1'),related:['ray']},
    {id:'crowd',
      captions:'Crowd overview|Circular flow|Forked route|Grand Central Station|Queuing|Density response|Combined behaviors|Avoidance|Local density|Density distribution|Elliptical field'.split('|'),
      title:'Crowd Simulation',type:'Academic',team:'Team',start:'2025-05',date:'2025-07',
      categories:['Simulation','Game AI','Algorithms'],tech:['C++','Unreal Engine'],
      summary:'Probability-based collision avoidance for agents moving through dense crowds.',
      role:'Collision avoidance · Team of four programmers',
      sections:[
        ['Crowd navigation','This C++ and Unreal Engine simulation models how agents navigate dense environments. Each agent estimates the probability of colliding with nearby agents and static obstacles.'],
        ['Density-aware steering','The steering system samples velocities around the preferred direction and weighs local density against collision risk. Adjusting the preferred velocity helps reduce oscillation in queues and crossing flows.']
      ],
      media:['CrowdSim/WarpDriver.webp',...files('CrowdSim','Circle WarpDriver|Fork WarpDriver|NYGrandCentral WarpDriver|Queue WarpDriver|DenseSense','webm'),...files('CrowdSim','Combination|Avoidance|Density|Density2|DenseEllip')],
      links:{'Research paper':'assets/docs/CrowdSim/Paper.pdf','Presentation':'assets/docs/CrowdSim/Presentation.pdf'}},
    {...spatial,id:'bvh',
      captions:'Bounding volumes|Full hierarchy|Hierarchy view 1|Hierarchy view 2|Hierarchy view 3'.split('|'),
      title:'Bounding Volume Hierarchies',
      summary:'Hierarchical bounds for culling geometry and accelerating ray and collision queries.',
      media:space('BVH_0|BVH_Full|BVH_1|BVH_2|BVH_3'),related:['octree','grid']},
    {...spatial,id:'octree',
      captions:'Octree cells|Point cloud|Collisions without tree overlay|Collisions with tree overlay'.split('|'),
      title:'Octree',
      summary:'A spatially hashed octree for moving objects and collision detection.',
      media:space('Octree_on|Octree_off|Octree_off_collisions|Octree_on_collisions'),related:['bvh','grid']},
    {...spatial,id:'grid',title:'Uniform Grid',
      summary:'A fixed-size spatial partition for accelerating intersection queries.',
      media:space('UniformGrid'),related:['bvh','octree']},
    {id:'drop',
      captions:'Shell-rendered grass|Game poster|Grass detail|Sunlight|City lighting|Ambient occlusion|BVH overlay|City geometry'.split('|'),
      title:'Drop-Off Duty',type:'Academic',team:'Team',start:'2024-09',date:'2025-04',
      categories:['Games','Rendering','Physics'],tech:['C++','OpenGL','GLSL'],
      summary:'Graphics programming for a 3D time-trial game built by five programmers.',
      role:'Graphics programmer · Team of five programmers',
      sections:[
        ['Game overview','Drop-Off Duty is a 3D driving and shooting game. Players race against the clock to complete delivery routes while avoiding obstacles.'],
        ['Rendering','A deferred OpenGL pipeline lights the city with multiple dynamic lights. Screen-space ambient occlusion and bloom add depth and highlight bright surfaces. Custom shaders handle water and use layered shells to give the grass volume.'],
        ['Scene queries','The rendering and physics systems share a bounding volume hierarchy for frustum culling and collision queries.']
      ],
      media:files('Drop-Off Duty','Grass|Poster|Grass2|Light|Lighting|ssao2_final|BVH|BVHDisabled'),links:{'DigiPen showcase':'https://www.digipen.es/showcase/student-games/drop-off-duty'}},
    {id:'trace',title:'Side Channel Trace Viewer',type:'Professional',team:'Solo',start:'2024-05',date:'2024-07',
      categories:['Tools','Rendering'],tech:['C++','OpenGL'],
      summary:'A tool for visualizing traces measured on embedded devices at IKERLAN.',
      sections:[
        ['Signal visualization','Developed during an embedded software internship at IKERLAN, this C++ and OpenGL viewer displays side-channel measurements from embedded systems. The example plots several waveforms on a shared time axis.']
      ],
      media:['SideChannelTraceViewer/SineWaves.png'],links:{}},
    {id:'zima',
      captions:'Zima Polaris|Level editor|Walking|Running|Jumping|Climbing|Swinging|Pushing|Pulling • 1|Pulling • 2|Throwing • 1|Throwing • 2'.split('|'),
      title:'Zima Polaris',type:'Academic',team:'Team',start:'2023-09',date:'2024-04',
      categories:['Games','Engine development','Tools'],tech:['C++','OpenGL','Dear ImGui'],
      summary:'Engine and level editing tools for a 2D puzzle platformer made by a team of 14.',
      role:'Lead engine programmer · Five programmers and nine artists',
      sections:[
        ['Engine architecture','Zima Polaris is a 2D puzzle platformer built on a custom C++ engine. The component system integrates physics, collision detection, animation and input. Resource management and scene serialization support the content pipeline.'],
        ['Level editor','A Dear ImGui editor lets artists and designers inspect scene hierarchies, select and transform multiple objects, and undo or redo edits. Dedicated mesh and collider tools support rapid level prototyping.']
      ],
      media:['Zima Polaris/ZimaPolaris.png',...files('Zima Polaris','Editor|Walk|Run|Jump|Climb|Swing|Push|Pull1|Pull2|Throw1|Throw2','webm')],
      links:{'DigiPen showcase':'https://www.digipen.es/showcase/student-games/zima-polaris','The Rookies':'https://www.therookies.co/entries/32766'}}
  ];
})();
