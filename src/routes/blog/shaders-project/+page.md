---
title: "Shaders Project"
date: "2020-12-03"
author: "Hayden Mankin"
categories: ["C/C++", "Project", "School", "Computer Science"]
excerpt: "Using OpenGL and GLSL shaders to implement phongs illumination model, ray cast shadows, and a multistep rendering process for mirrors."
image: "/blog/shaders-project/f196cd2d88.png"
thumb: "/blog/shaders-project/thumb.webp"
imageWidth: 1093
imageHeight: 877
imageAlt: "Architectural Model"
---

## Architectural Model Renderer

For this project we were given a large amount of starter code, the architectural model renderer was already functional. However, it utilized default lighting, did not cast shadows, and the mirrors did not work. Our job was to implement a shader that would handle lighting, with cast shadows, and a multistep rendering process for the mirrors.

I wanted to leave as much of my professors code in tact as possible, so I replaced his call to the display list with my own `renderScene `method, I was able to consolidate most of my code inside this method with some exceptions. The setup functions that do some math and loading of resources had to be in a seperate method as they were only ran once. The `renderScene `method is below:

```cpp
void renderScene() {
    // Shadow Map
    //glEnable(GL_CULL_FACE);
    //First step: Render from the light POV to a FBO, story depth values only
    glBindFramebufferEXT(GL_FRAMEBUFFER_EXT, fboId);	//Rendering offscreen

    //Using the fixed pipeline to render to the depthbuffer
    glUseProgramObjectARB(0);

    // In the case we render the shadowmap to a higher resolution, the viewport must be modified accordingly.
    glViewport(0, 0, RENDER_WIDTH * SHADOW_MAP_RATIO, RENDER_HEIGHT * SHADOW_MAP_RATIO);

    // Clear previous frame values
    glClear(GL_DEPTH_BUFFER_BIT);

    //Disable color rendering, we only want to write to the Z-Buffer
    glColorMask(GL_FALSE, GL_FALSE, GL_FALSE, GL_FALSE);

    //setup matrices
    glPushMatrix();
    recVec r;
    GLdouble ratio, radians, wd2, ndfl;
    GLdouble left, right, top, bottom, nearc, farc;

    nearc = -gCamera.viewPos.z - gShapeSize * 0.5;
    if (nearc < 0.1) nearc = 0.1;
    farc = -gCamera.viewPos.z + gShapeSize * 0.5;

    nearc = 300;
    farc = 4000;

    // Misc stuff
    ratio = gCamera.screenWidth / (double)gCamera.screenHeight;
    radians = DTOR * gCamera.aperture / 2;
    wd2 = nearc * tan(radians);
    ndfl = nearc / gCamera.focalLength;
		
    glMatrixMode(GL_PROJECTION);
    glPushMatrix();
    glLoadIdentity();

    left = -ratio * wd2;
    right = ratio * wd2;
    
    top = wd2;
    bottom = -wd2;
    glFrustum(left, right, bottom, top, nearc, farc);
    //gluPerspective(45, RENDER_WIDTH / RENDER_HEIGHT, 300, 4000);
    glMatrixMode(GL_MODELVIEW);
    glLoadIdentity();

    gluLookAt(light_position[0], light_position[1], light_position[2], 0, 0, 0, 0, 1, 0);
    
    // Culling switching, rendering only backface, this is done to avoid self-shadowing
    //glCullFace(GL_FRONT);
    glCallList(gPolyList);

    //Save modelview/projection matrice into texture7, also add a biais
    setTextureMatrix();

    // Now rendering from the camera POV, using the FBO to generate shadows
    glBindFramebufferEXT(GL_FRAMEBUFFER_EXT, 0);

    glViewport(0, 0, RENDER_WIDTH, RENDER_HEIGHT);

    //Enabling color write (previously disabled for light POV z-buffer rendering)
    glColorMask(GL_TRUE, GL_TRUE, GL_TRUE, GL_TRUE);

    // Clear previous frame values
    glClear(GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT);

    //Using the shadow shader
    glUseProgramObjectARB(shadowShaderId);
    glUniform1iARB(shadowMapUniform, 7);
    glActiveTextureARB(GL_TEXTURE7);
    glBindTexture(GL_TEXTURE_2D, depthTextureId);

    //setup matrices
    glPopMatrix();
    glMatrixMode(GL_PROJECTION);
    glPopMatrix();
    glMatrixMode(GL_MODELVIEW);
    glDisable(GL_CULL_FACE);
    
    glCallList(gPolyList);

    glEnable(GL_STENCIL_TEST);
    
    glStencilFunc(GL_ALWAYS, 1, 0xFF); 
    glStencilOp(GL_KEEP, GL_KEEP, GL_REPLACE);
    glStencilMask(0xFF); 
    glDepthMask(GL_FALSE); 
    glClear(GL_STENCIL_BUFFER_BIT); 
    glUseProgramObjectARB(0);
    mesh242();
    mesh243();
    
    glStencilFunc(GL_EQUAL, 1, 0xFF); 
    glStencilMask(0x00); 
    glDepthMask(GL_TRUE);
    glClear(GL_DEPTH_BUFFER_BIT);
    
    GLdouble pe[] = { 0,0,-1,161 };
    glClipPlane(GL_CLIP_PLANE0, pe);
    glEnable(GL_CLIP_PLANE0);
    glUseProgramObjectARB(shadowShaderId);
     
    glTranslatef(0, 0, 342);
    glScalef(1, 1, -1);
  
    glCallList(gPolyList);
    
    glDisable(GL_CLIP_PLANE0);
    
    glDisable(GL_STENCIL_TEST);
    
    glUseProgramObjectARB(0);
}
```

The other core part of this project was utilizing a shader. We had already implemented Phong's Illumination Model in another project, however this was the first time I had written a shader. Most of the code needed for Phong's Illumination Model and casting shadows were present in our professors notes, and the hard part was making them work together. The vertex and fragment shaders are below

```glsl
// Used for shadow lookup
varying vec4 ShadowCoord;
varying vec3 normal;
varying vec4 position;

void main()
{
	normal = normalize(gl_NormalMatrix * gl_Normal);
	position = gl_ModelViewMatrix * gl_Vertex;

    ShadowCoord= gl_TextureMatrix[7] * gl_Vertex;
  
	gl_Position = ftransform();

	gl_ClipVertex = gl_ModelViewMatrix * gl_Vertex;

	gl_FrontColor = gl_Color;
}


```

```glsl
uniform sampler2D ShadowMap;
varying vec4 ShadowCoord;
varying vec3 normal;
varying vec4 position;
void main()
{	
	vec3 norm = normalize(normal);

	vec3 lightv = normalize(gl_LightSource[0].position.xyz);
	vec3 viewv = -normalize(position.xyz);
	vec3 halfv = normalize(lightv + viewv);
	if (dot(halfv, norm) < 0)
		norm = -norm;

	vec4 diffuse = max(0.0, dot(lightv, norm)) * gl_Color * gl_LightSource[0].diffuse;

	vec4 ambient = gl_Color * gl_LightSource[0].ambient;

	vec4 specular = vec4(0.0, 0.0, 0.0, 1.0);

	if (dot(lightv, viewv) > 0.0) {
		specular = pow(max(0.0, dot(norm, halfv)), gl_FrontMaterial.shininess) * gl_FrontMaterial.specular * gl_LightSource[0].specular;
	}

	vec4 shadowCoordinateWdivide = ShadowCoord / ShadowCoord.w;
	
	shadowCoordinateWdivide.z -= 0.00005;

	float distanceFromLight = texture2D(ShadowMap, shadowCoordinateWdivide.st).z;

	float shadow = 1.0;
	if (ShadowCoord.w > 0.0)
		shadow = distanceFromLight < shadowCoordinateWdivide.z ? 0.5 : 1.0;

	vec3 color = clamp(vec3(ambient + shadow * diffuse + shadow * specular), 0.0, 1.0);

	gl_FragColor = vec4(color , 1.0);
 
}


```


Github Repository: [https://github.com/DryCreations/CEG4500-Project4](https://github.com/DryCreations/CEG4500-Project4)


<video src="/blog/shaders-project/29864359ac.mp4" aria-label="House" autoplay loop muted playsinline controls></video>
