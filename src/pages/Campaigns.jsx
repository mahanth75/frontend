import { useEffect, useState } from "react";
import API from "../api";

function Campaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [campaign, setCampaign] = useState({
    campaignName: "",
    platform: "",
    targetAudience: "",
    description: "",
    startDate: "",
    endDate: "",
    budget: "",
    status: "ACTIVE",
  });

  const handleChange = (e) => {
    setCampaign({ ...campaign, [e.target.name]: e.target.value });
  };

  const loadCampaigns = async () => {
    try {
      const res = await API.get("/campaigns");
      setCampaigns(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadCampaigns();
  }, []);

  const createCampaign = async (e) => {
    e.preventDefault();

    try {
      await API.post("/campaigns", {
        ...campaign,
        budget: Number(campaign.budget),
      });
      alert("Campaign created");
      loadCampaigns();
    } catch (err) {
      alert("Campaign failed");
      console.log(err);
    }
  };

  return (
    <div className="container">
      <h2>Marketing Campaigns</h2>

      <form onSubmit={createCampaign} className="form">
        <input name="campaignName" placeholder="Campaign Name" value={campaign.campaignName} onChange={handleChange} required />
        <input name="platform" placeholder="Platform: Instagram / Website / YouTube" value={campaign.platform} onChange={handleChange} />
        <input name="targetAudience" placeholder="Target Audience" value={campaign.targetAudience} onChange={handleChange} />
        <textarea name="description" placeholder="Description" value={campaign.description} onChange={handleChange}></textarea>
        <input name="startDate" type="date" value={campaign.startDate} onChange={handleChange} />
        <input name="endDate" type="date" value={campaign.endDate} onChange={handleChange} />
        <input name="budget" type="number" placeholder="Budget" value={campaign.budget} onChange={handleChange} />
        <select name="status" value={campaign.status} onChange={handleChange}>
          <option value="ACTIVE">ACTIVE</option>
          <option value="PAUSED">PAUSED</option>
          <option value="COMPLETED">COMPLETED</option>
        </select>
        <button>Create Campaign</button>
      </form>

      <div className="cards">
        {campaigns.map((c) => (
          <div className="card" key={c.id}>
            <h3>{c.campaignName}</h3>
            <p>{c.description}</p>
            <p><b>Platform:</b> {c.platform}</p>
            <p><b>Audience:</b> {c.targetAudience}</p>
            <p><b>Budget:</b> ₹{c.budget}</p>
            <p><b>Status:</b> {c.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Campaigns;