import { Project } from "@/data/projects";
import { ExperienceItem } from "@/data/experience";

// Determinar la URL base: En servidor usa API_URL real, en cliente usa el Proxy
const getBaseUrl = () => {
  if (typeof window === "undefined") {
    return process.env.API_URL || "";
  }
  return "/api/proxy";
};

const AUTH_URL = "/api/auth/login";

/**
 * Helper to extract data from the 'result' field of the API response if it exists.
 */
function extractResult(data: any): any {
  if (data && typeof data === "object" && "result" in data) {
    return data.result;
  }
  return data;
}

/**
 * Fetches all projects from the API.
 */
export async function getProjects(lang?: string): Promise<Project[]> {
  const baseUrl = getBaseUrl();
  try {
    let url = `${baseUrl}/projects`;
    if (lang) {
      url += `?lang=${encodeURIComponent(lang.toLowerCase())}`;
    }

    const response = await fetch(url, {
      next: { revalidate: 3600 },
      headers: { ...getAuthHeader() },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch projects");
    }

    const rawData = await response.json();
    const data = extractResult(rawData);

    // Mapeo de campos: de 'technologies' (API) a 'techStack' (Local)
    return (Array.isArray(data) ? data : []).map((p: any) => ({
      ...p,
      techStack: p.technologies || [],
      repoUrl: p.githubUrl,
    }));
  } catch (error) {
    console.error("Error fetching projects:", error);
    throw error;
  }
}

/**
 * Fetches all experience items from the API.
 */
export async function getExperience(lang?: string): Promise<ExperienceItem[]> {
  const baseUrl = getBaseUrl();
  try {
    let url = `${baseUrl}/experience`;
    if (lang) {
      url += `?lang=${encodeURIComponent(lang.toLowerCase())}`;
    }

    const response = await fetch(url, {
      next: { revalidate: 3600 },
      headers: { ...getAuthHeader() },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch experience");
    }

    const rawData = await response.json();
    const data = extractResult(rawData);

    // Mapeo de campos: de 'position' (API) a 'role' (Local)
    return (Array.isArray(data) ? data : []).map((e: any) => ({
      ...e,
      role: e.position,
      period: `${e.startDate} - ${e.current ? "Presente" : e.endDate}`,
    }));
  } catch (error) {
    console.error("Error fetching experience:", error);
    throw error;
  }
}

/**
 * Create a new experience item
 */
export async function createExperience(experienceData: any): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/experience`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify(experienceData),
    });

    return response.ok;
  } catch (error) {
    console.error("Create experience error:", error);
    return false;
  }
}

/**
 * Update an experience item
 */
export async function updateExperience(
  id: string,
  experienceData: any,
): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/experience/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify(experienceData),
    });

    return response.ok;
  } catch (error) {
    console.error("Update experience error:", error);
    return false;
  }
}

/**
 * Delete an experience item
 */
export async function deleteExperience(id: string): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/experience/${id}`, {
      method: "DELETE",
      headers: { ...getAuthHeader() },
    });

    return response.ok;
  } catch (error) {
    console.error("Delete experience error:", error);
    return false;
  }
}

/**
 * Fetches a single project by ID.
 */
export async function getProjectById(
  id: string,
  lang?: string,
): Promise<Project | null> {
  const baseUrl = getBaseUrl();
  try {
    let url = `${baseUrl}/projects/${id}`;
    if (lang) {
      url += `?lang=${encodeURIComponent(lang.toLowerCase())}`;
    }

    const response = await fetch(url, {
      next: { revalidate: 3600 },
      headers: { ...getAuthHeader() },
    });

    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error("Failed to fetch project");
    }

    const rawData = await response.json();
    const p = extractResult(rawData);

    // Mapeo de campos
    return {
      ...p,
      techStack: p.technologies || [],
      repoUrl: p.githubUrl,
    };
  } catch (error) {
    console.error(`Error fetching project ${id}:`, error);
    throw error;
  }
}

/**
 * Fetches all skills from the API.
 */
export async function getSkills(): Promise<string[]> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/skills`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) throw new Error("Failed to fetch skills");

    const rawData = await response.json();
    const data = extractResult(rawData);
    return (Array.isArray(data) ? data : []).map((s: any) => s.name || s);
  } catch (error) {
    console.error("Error fetching skills:", error);
    throw error;
  }
}

/**
 * Fetches all skills with full data (for admin)
 */
export async function getSkillsFull(): Promise<any[]> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/skills`, {
      next: { revalidate: 3600 },
    });
    if (!response.ok) throw new Error("Failed to fetch skills");
    const rawData = await response.json();
    return extractResult(rawData) || [];
  } catch (error) {
    console.error("Error fetching full skills:", error);
    return [];
  }
}

/**
 * Fetches about information from the API.
 */
export async function getAbout(lang?: string): Promise<any> {
  const baseUrl = getBaseUrl();
  try {
    let url = `${baseUrl}/about`;
    if (lang) {
      url += `?lang=${encodeURIComponent(lang.toLowerCase())}`;
    }

    const response = await fetch(url, {
      next: { revalidate: 3600 },
      headers: { ...getAuthHeader() },
    });

    if (!response.ok) throw new Error("Failed to fetch about info");

    const rawData = await response.json();
    return extractResult(rawData);
  } catch (error) {
    console.error("Error fetching about info:", error);
    return null;
  }
}

/**
 * Update about information
 */
export async function updateAbout(
  id: string,
  aboutData: any,
): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/about/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify(aboutData),
    });

    return response.ok;
  } catch (error) {
    console.error("Update about error:", error);
    return false;
  }
}

/**
 * Sends a contact email.
 */
export async function sendEmail(data: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    // Ensure default subject if not provided
    const payload = {
      ...data,
      subject: data.subject || "Nuevo mensaje desde Porfolio V2",
    };

    const response = await fetch(`${baseUrl}/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) throw new Error("Failed to send email");
    return true;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
}

/**
 * Helper to get the auth token from local storage
 */
const getAuthHeader = (): Record<string, string> => {
  if (typeof window === "undefined") return {};
  const token = localStorage.getItem("auth_token");
  const lang = localStorage.getItem("language") || "es";

  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    "Accept-Language": lang.toLowerCase(),
  };
};

/**
 * Login tracking local state for error messages
 */
export async function login(
  email: string,
  password: string,
): Promise<string | null> {
  try {
    const response = await fetch(AUTH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errorMsg =
        data.error || data.message || `Error ${response.status}: Login failed`;
      throw new Error(errorMsg);
    }

    const token = data.token || data.access_token || data;
    if (typeof token === "string") {
      localStorage.setItem("auth_token", token);
      return token;
    }
    return null;
  } catch (error: any) {
    console.error("Login error:", error);
    // We throw the error so the UI can show the rate limit message
    throw error;
  }
}

/**
 * Exchange a Supabase Google session for a panel session
 */
export async function loginWithGoogleSession(
  accessToken: string,
): Promise<void> {
  const response = await fetch(`${getBaseUrl()}/auth/google`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ accessToken }),
  });

  const data = extractResult(await response.json().catch(() => null));
  if (!response.ok || typeof data?.access_token !== "string") {
    throw new Error(
      response.status === 401
        ? "Esta cuenta de Google no tiene acceso al panel."
        : "No se pudo iniciar sesión con Google. Inténtalo de nuevo.",
    );
  }
  localStorage.setItem("auth_token", data.access_token);
}

/**
 * Upload an image to the API
 */
export async function uploadImage(file: File): Promise<string | null> {
  const baseUrl = getBaseUrl();
  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${baseUrl}/upload/image`, {
      method: "POST",
      headers: { ...getAuthHeader() },
      body: formData,
    });

    if (!response.ok) throw new Error("Upload failed");

    const rawData = await response.json();
    const data = extractResult(rawData);
    return data.url || data.secure_url || data;
  } catch (error) {
    console.error("Upload error:", error);
    return null;
  }
}

/**
 * Create a new project
 */
export async function createProject(projectData: any): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/projects`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify(projectData),
    });

    return response.ok;
  } catch (error) {
    console.error("Create project error:", error);
    return false;
  }
}

/**
 * Update a project
 */
export async function updateProject(
  id: string,
  projectData: any,
): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/projects/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify(projectData),
    });

    return response.ok;
  } catch (error) {
    console.error("Update project error:", error);
    return false;
  }
}

/**
 * Delete a project
 */
export async function deleteProject(id: string): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/projects/${id}`, {
      method: "DELETE",
      headers: { ...getAuthHeader() },
    });

    return response.ok;
  } catch (error) {
    console.error("Delete project error:", error);
    return false;
  }
}

/**
 * Create a new skill
 */
export async function createSkill(skillData: any): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/skills`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify(skillData),
    });

    return response.ok;
  } catch (error) {
    console.error("Create skill error:", error);
    return false;
  }
}

/**
 * Update a skill
 */
export async function updateSkill(
  id: string,
  skillData: any,
): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/skills/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify(skillData),
    });

    return response.ok;
  } catch (error) {
    console.error("Update skill error:", error);
    return false;
  }
}

/**
 * Delete a skill
 */
export async function deleteSkill(id: string): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/skills/${id}`, {
      method: "DELETE",
      headers: { ...getAuthHeader() },
    });

    return response.ok;
  } catch (error) {
    console.error("Delete skill error:", error);
    return false;
  }
}

function mapBackendPostToFrontend(post: any, lang?: string) {
  if (!post) return null;
  if (lang) {
    return {
      id: post.id,
      slug: post.slug,
      title: post.title,
      content: post.content,
      excerpt: post.summary || "",
      imageUrl: post.coverImage || "",
      date: post.publishedAt || post.createdAt || "",
      tags: post.tags || [],
      published: post.published,
    };
  } else {
    return {
      id: post.id,
      slug: post.slug,
      title: post.titleEn || "",
      titleEs: post.titleEs || "",
      content: post.contentEn || "",
      contentEs: post.contentEs || "",
      excerpt: post.summaryEn || "",
      excerptEs: post.summaryEs || "",
      imageUrl: post.coverImage || "",
      date: post.publishedAt || post.createdAt || "",
      tags: post.tags || [],
      published: post.published,
    };
  }
}

/**
 * Fetch all blogs
 */
export async function getBlogs(lang?: string): Promise<any[]> {
  const baseUrl = getBaseUrl();
  // En el servidor (build, sitemap, SSR) sin API configurada no hay posts.
  if (typeof window === "undefined" && !baseUrl) return [];
  try {
    let url = `${baseUrl}/blogs`;
    if (lang) {
      url += `?lang=${encodeURIComponent(lang.toLowerCase())}`;
    }

    const response = await fetch(url, {
      next: { revalidate: 3600 },
      headers: { ...getAuthHeader() },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      if (response.status === 404) return [];
      console.warn("Failed to fetch blogs:", response.statusText);
      return [];
    }
    const rawData = await response.json();
    const data = extractResult(rawData);
    if (!Array.isArray(data)) return [];
    return data.map((post) => mapBackendPostToFrontend(post, lang));
  } catch (error) {
    return [];
  }
}

/**
 * Fetch a single blog post by slug
 */
export async function getBlogBySlug(slug: string, lang?: string): Promise<any | null> {
  const baseUrl = getBaseUrl();
  // En el servidor (build, sitemap, SSR) sin API configurada no hay posts.
  if (typeof window === "undefined" && !baseUrl) return null;
  try {
    let url = `${baseUrl}/blogs/${slug}`;
    if (lang) {
      url += `?lang=${encodeURIComponent(lang.toLowerCase())}`;
    }
    const response = await fetch(url, {
      next: { revalidate: 3600 },
      headers: { ...getAuthHeader() },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) return null;
    const rawData = await response.json();
    const data = extractResult(rawData);
    return mapBackendPostToFrontend(data, lang);
  } catch (error) {
    return null;
  }
}

/**
 * Create a new blog post
 */
export async function createBlog(blogData: any): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    const payload = {
      slug: blogData.slug,
      titleEn: blogData.title,
      titleEs: blogData.titleEs,
      contentEn: blogData.content,
      contentEs: blogData.contentEs,
      summaryEn: blogData.excerpt || null,
      summaryEs: blogData.excerptEs || null,
      coverImage: blogData.imageUrl || null,
      published: blogData.published ?? true,
      publishedAt: blogData.date ? new Date(blogData.date).toISOString() : null,
      tags: Array.isArray(blogData.tags) ? blogData.tags : [],
    };

    const response = await fetch(`${baseUrl}/blogs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify(payload),
    });

    return response.ok;
  } catch (error) {
    return false;
  }
}

/**
 * Update a blog post
 */
export async function updateBlog(id: string, blogData: any): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    const payload = {
      slug: blogData.slug,
      titleEn: blogData.title,
      titleEs: blogData.titleEs,
      contentEn: blogData.content,
      contentEs: blogData.contentEs,
      summaryEn: blogData.excerpt || null,
      summaryEs: blogData.excerptEs || null,
      coverImage: blogData.imageUrl || null,
      published: blogData.published ?? true,
      publishedAt: blogData.date ? new Date(blogData.date).toISOString() : null,
      tags: Array.isArray(blogData.tags) ? blogData.tags : [],
    };

    const response = await fetch(`${baseUrl}/blogs/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify(payload),
    });

    return response.ok;
  } catch (error) {
    return false;
  }
}

/**
 * Delete a blog post
 */
export async function deleteBlog(id: string): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/blogs/${id}`, {
      method: "DELETE",
      headers: { ...getAuthHeader() },
    });

    return response.ok;
  } catch (error) {
    return false;
  }
}

/**
 * Create a new booking
 */
export async function createBooking(bookingData: any): Promise<any> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/booking/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify(bookingData),
    });

    const rawData = await response.json();
    if (!response.ok) {
      console.error("Create booking error:", rawData);
      return null;
    }
    return extractResult(rawData);
  } catch (error) {
    console.error("Create booking error:", error);
    return null;
  }
}

/**
 * Confirm a booking with a token
 */
export async function confirmBooking(token: string): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(
      `${baseUrl}/booking/bookings/confirm?token=${token}`,
      {
        method: "GET",
        headers: {
          ...getAuthHeader(),
        },
      },
    );

    return response.ok;
  } catch (error) {
    console.error("Confirm booking error:", error);
    return false;
  }
}

/**
 * Fetch the start times of a date where an appointment of that length fits
 */
export async function getAvailableSlots(
  date: string,
  minutes: number,
): Promise<string[]> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(
      `${baseUrl}/booking/bookings/available-slots?date=${date}&duration=${minutes}`,
      {
        headers: {
          ...getAuthHeader(),
        },
      },
    );

    if (!response.ok) return [];

    const rawData = await response.json();
    const data = extractResult(rawData);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching slots:", error);
    return [];
  }
}

/**
 * Fetch schedule configuration
 */
export async function getScheduleConfig(): Promise<any> {
  const baseUrl = getBaseUrl();
  try {
    // Fetch both config and blocked dates in parallel
    const [configResponse, blockedDatesData] = await Promise.all([
      fetch(`${baseUrl}/booking/schedule`, {
        next: { revalidate: 0 },
        headers: { ...getAuthHeader() },
      }),
      getBlockedDates(),
    ]);

    if (!configResponse.ok) {
      // Return default config if endpoint fails or doesn't exist yet
      return {
        workDays: [1, 2, 3, 4, 5],
        startHour: "09:00",
        endHour: "17:00",
        interval: 30,
        blockedDates: [],
        breaks: [],
      };
    }

    const rawData = await configResponse.json();
    const data = extractResult(rawData);

    // Normalize breaks: backend might return startTime/endTime or start/end
    const normalizedBreaks = (data.breaks || []).map((brk: any) => ({
      start: brk.start || brk.startTime,
      end: brk.end || brk.endTime,
    }));

    // Extract just the dates (YYYY-MM-DD); the backend returns full timestamps
    const blockedDatesStrings = (blockedDatesData || []).map((bd: any) =>
      String(bd.date).slice(0, 10),
    );

    return {
      workDays: data.workingDays || [],
      startHour: data.startHour || "09:00",
      endHour: data.endHour || "17:00",
      interval: data.slotDuration || 30,
      blockedDates: blockedDatesStrings,
      breaks: normalizedBreaks,
    };
  } catch (error) {
    console.error("Error fetching schedule config:", error);
    return {
      workDays: [1, 2, 3, 4, 5],
      startHour: "09:00",
      endHour: "17:00",
      interval: 30,
      blockedDates: [],
      breaks: [],
    };
  }
}

/**
 * Update schedule configuration
 */
export async function updateScheduleConfig(config: any): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    // Map frontend model to backend DTO
    // Backend expects startTime/endTime for breaks, not start/end
    const mappedBreaks = (config.breaks || []).map((brk: any) => ({
      startTime: brk.start || brk.startTime,
      endTime: brk.end || brk.endTime,
    }));

    const payload = {
      workingDays: config.workDays,
      startHour: config.startHour,
      endHour: config.endHour,
      slotDuration: config.interval,
      breaks: mappedBreaks,
      // blockedDates are handled via separate endpoints
    };

    const response = await fetch(`${baseUrl}/booking/schedule`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify(payload),
    });

    return response.ok;
  } catch (error) {
    console.error("Error updating schedule config:", error);
    return false;
  }
}

/**
 * Fetch all blocked dates
 */
export async function getBlockedDates(): Promise<any[]> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(`${baseUrl}/booking/schedule/blocked-dates`, {
      headers: { ...getAuthHeader() },
    });

    if (!response.ok) return [];

    const rawData = await response.json();
    const data = extractResult(rawData);

    // Normalize: if backend uses startDate, map it to date for the UI
    return (Array.isArray(data) ? data : []).map((item: any) => ({
      ...item,
      date: item.date || item.startDate,
    }));
  } catch (error) {
    console.error("Error fetching blocked dates:", error);
    return [];
  }
}

/**
 * Create a blocked date
 */
export async function createBlockedDate(dateData: {
  date: string;
  reason?: string;
}): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    // Backend requires startDate and endDate instead of 'date'
    const payload = {
      startDate: dateData.date,
      endDate: dateData.date,
      reason: dateData.reason || "Blocked",
    };

    const response = await fetch(`${baseUrl}/booking/schedule/blocked-dates`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify(payload),
    });

    return response.ok;
  } catch (error) {
    console.error("Error creating blocked date:", error);
    return false;
  }
}

/**
 * Delete a blocked date
 */
export async function deleteBlockedDate(id: string): Promise<boolean> {
  const baseUrl = getBaseUrl();
  try {
    const response = await fetch(
      `${baseUrl}/booking/schedule/blocked-dates/${id}`,
      {
        method: "DELETE",
        headers: { ...getAuthHeader() },
      },
    );

    return response.ok;
  } catch (error) {
    console.error("Error deleting blocked date:", error);
    return false;
  }
}

/**
 * Get the Google authorization URL that connects the admin's calendar
 */
export async function getGoogleCalendarAuthUrl(): Promise<string> {
  const response = await fetch(
    `${getBaseUrl()}/booking/google-calendar/auth`,
    { headers: { ...getAuthHeader() } },
  );

  if (response.status === 401) {
    throw new Error("Tu sesión venció. Vuelve a iniciar sesión en el panel.");
  }

  const data = extractResult(await response.json().catch(() => null));
  if (!response.ok || typeof data?.url !== "string") {
    throw new Error("No se pudo iniciar la conexión con Google Calendar.");
  }
  return data.url;
}
