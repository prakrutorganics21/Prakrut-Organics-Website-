const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

type Web3FormsResponse = {
  success?: boolean;
  message?: string;
};

const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;

export async function submitInquiryToWeb3Forms(data: FormData) {
  if (!accessKey) {
    throw new Error("Web3Forms access key is not configured.");
  }

  const value = (name: string) => String(data.get(name) ?? "").trim();
  const fullName = value("fullName");
  const email = value("email");
  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `New bulk inquiry from ${fullName || "website visitor"}`,
      from_name: "Prakrut Organics website",
      replyto: email,
      name: fullName,
      email,
      phone: value("mobile"),
      company: value("companyName"),
      business_type: value("businessType"),
      city_state: value("cityState"),
      product: value("product"),
      quantity_kg: value("quantityKg"),
      packaging: value("packaging"),
      message: value("message"),
    }),
  });

  const result = (await response.json()) as Web3FormsResponse;
  if (!response.ok || !result.success) {
    throw new Error(result.message || "Unable to send the inquiry.");
  }
}
