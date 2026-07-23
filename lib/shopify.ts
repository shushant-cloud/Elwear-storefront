const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;
export const isShopifyConfigured = Boolean(domain && token);
export async function storefrontFetch<T>(query: string, variables = {}): Promise<T> {
  if (!isShopifyConfigured) throw new Error("Shopify is not configured. Add Storefront API credentials to .env.local.");
  const response = await fetch(`https://${domain}/api/2025-01/graphql.json`, { method: "POST", headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": token! }, body: JSON.stringify({ query, variables }), next: { revalidate: 60 } });
  if (!response.ok) throw new Error("Shopify Storefront API request failed.");
  return response.json();
}
