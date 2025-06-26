export const extractDomain = (url) => {
    try {
      const hostname = new URL(url).hostname; // Get the hostname from the URL
      const parts = hostname.split(".").filter(part => part !== "www"); // Remove "www"
      
      if (parts.length >= 2) {
        return `${parts[parts?.length - 2]}.${parts[parts?.length - 1]}`; // Take last two parts
      }
      
      return hostname; // Fallback if something goes wrong
    } catch (error) {
      console.error(`Invalid URL: ${url}`);
      return "";
    }
  };  