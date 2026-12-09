const URL = import.meta.env.VITE_API_URL;

export async function PostSite(information) {
  const res = await fetch(`${URL}/site`, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(information),
  });
  const data = await res.json();
  return data;
}

export async function GetOneSite(User_id) {
  try {
    const res = await fetch(`${URL}/site/${User_id}`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
      },
      credentials: "include",
    });
    const userSites = await res.json();
    return userSites.Sites;
  } catch (error) {
    console.log(error);
  }
}

export async function deleteSite(id) {
  try {
    const res = await fetch(`${URL}/site/${id}`, {
      method: "DELETE",
      headers: {
        "Content-type": "application/json",
      },
      credentials: "include",
    });
    if (!res.ok) {
      throw new Error("some error in fetch data");
    }
    const result = res.json();
    return result.message;
  } catch (error) {
    throw new Error("Con't fetch the Site");
  }
}

export async  function getOneSite(id){
    const res = await fetch(`${URL}/site/current_site/${id}`, {
        method: "GET",
        headers: {
            'Content-type':  "application/json"
        },
        credentials: "include"
    })
        if(!res.ok){
            throw new Error("error in get site")
        }
        const site = await res.json()
        return(site)
    }


export  async function getAllSites() {
    console.log("name ")
  const res = await fetch(`${URL}/site`, {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    throw new Error("can't get sites");
  }
  const sites = await res.json();
  return sites.sites;
}

export async function updateSite(id, information) {
  const res = await fetch(`${URL}/site/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(information),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || data.error || "Unable to update site.");
  }
  return data;
}
