const URL = import.meta.env.VITE_API_URL;

export async function getAllMyIntervention(id) {
  try {
    const res = await fetch(`${URL}/interventions/yourintervention/${id}`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
      },
      credentials: "include",
    });
    if (!res.ok) {
      console.log("error in request get intervention user");
    }
    const interventions = await res.json();
    console.log(interventions); // that ois comming
    return interventions;
  } catch (error) {
    console.log("can't get intervention o user");
    console.log(error);
  }
}

export async function CreateIntervention(intervention) {
  console.log(`${URL}/interventions`);
  //   return
  try {
    const res = await fetch(`${URL}/interventions`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(intervention),
    });
    if (!res.ok) {
      console.log("error in request get intervention user");
    }
    const interventions = await res.json();
    console.log(interventions); // that ois comming
  } catch (error) {
    console.log("can't get intervention o user");
    console.log(error);
  }
}

export async function getIntervention(id) {
  try {
    const res = await fetch(`${URL}/interventions/${id}`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
      },
      credentials: "include",
    });
    if (!res.ok) {
      console.log("error in request get intervention user");
    }
    const intervention = await res.json();
    return intervention;
  } catch (error) {
    console.log("can't get intervention oF user");
    console.log(error);
  }
}
export async function startIntervention(id, information) {
    // console.log(`${URL}/interventions/${id}`)
  try {
    const res = await fetch(`${URL}/interventions/${id}`, {
      method: "PUT",
      headers: {
        "Content-type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(information),
    });
    console.log(res)
    if (!res.ok) {
      console.log("error in request get intervention user");
    }
    const intervention = await res.json();
    return intervention;
  } catch (error) {
    console.log("can't get intervention oF user");
    console.log(error);
  }
}
// I need to create api for getting the intervetion that is close to him

export async function ClientMyIntervetion(id){
   try {
    const res = await fetch(`${URL}/interventions/client/${id}`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
      },
      credentials: "include",
    });
    if (!res.ok) {
      console.log("error in request get intervention user");
    }
    const interventions = await res.json();
    console.log("level of the function api=>", interventions)
    return interventions;
  } catch (error) {
    console.log("can't get intervention oF user");
    console.log(error);
  }   
}



