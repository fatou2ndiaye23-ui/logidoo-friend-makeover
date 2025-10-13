import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DeveloperSidebar } from "@/components/sidebars/DeveloperSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const DeveloperExemples = () => {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <DeveloperSidebar />
        <main className="flex-1">
          <header className="h-16 border-b flex items-center px-4">
            <SidebarTrigger />
            <h2 className="text-xl font-semibold ml-4">Exemples de code</h2>
          </header>
          <div className="container mx-auto p-6">
            <Tabs defaultValue="javascript" className="space-y-6">
              <TabsList>
                <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                <TabsTrigger value="python">Python</TabsTrigger>
                <TabsTrigger value="php">PHP</TabsTrigger>
                <TabsTrigger value="curl">cURL</TabsTrigger>
              </TabsList>

              <TabsContent value="javascript">
                <Card>
                  <CardHeader>
                    <CardTitle>Exemples JavaScript / Node.js</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-2">Créer une expédition</h3>
                      <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto">
                        <code className="text-sm">{`const axios = require('axios');

const createShipment = async () => {
  try {
    const response = await axios.post(
      'https://api.terangalogix.com/v1/shipments',
      {
        origin: 'Dakar, Sénégal',
        destination: 'Paris, France',
        weight: '2.5',
        dimensions: '30x20x15',
        service_type: 'express'
      },
      {
        headers: {
          'Authorization': 'Bearer YOUR_API_KEY',
          'Content-Type': 'application/json'
        }
      }
    );
    console.log(response.data);
  } catch (error) {
    console.error('Erreur:', error.response.data);
  }
};

createShipment();`}</code>
                      </pre>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Suivre une expédition</h3>
                      <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto">
                        <code className="text-sm">{`const trackShipment = async (shipmentId) => {
  const response = await fetch(
    \`https://api.terangalogix.com/v1/shipments/\${shipmentId}/track\`,
    {
      headers: {
        'Authorization': 'Bearer YOUR_API_KEY'
      }
    }
  );
  const data = await response.json();
  return data;
};`}</code>
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="python">
                <Card>
                  <CardHeader>
                    <CardTitle>Exemples Python</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-2">Créer une expédition</h3>
                      <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto">
                        <code className="text-sm">{`import requests

def create_shipment():
    url = 'https://api.terangalogix.com/v1/shipments'
    headers = {
        'Authorization': 'Bearer YOUR_API_KEY',
        'Content-Type': 'application/json'
    }
    data = {
        'origin': 'Dakar, Sénégal',
        'destination': 'Paris, France',
        'weight': '2.5',
        'dimensions': '30x20x15',
        'service_type': 'express'
    }
    
    response = requests.post(url, json=data, headers=headers)
    return response.json()

result = create_shipment()
print(result)`}</code>
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="php">
                <Card>
                  <CardHeader>
                    <CardTitle>Exemples PHP</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-2">Créer une expédition</h3>
                      <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto">
                        <code className="text-sm">{`<?php

$api_key = 'YOUR_API_KEY';
$url = 'https://api.terangalogix.com/v1/shipments';

$data = [
    'origin' => 'Dakar, Sénégal',
    'destination' => 'Paris, France',
    'weight' => '2.5',
    'dimensions' => '30x20x15',
    'service_type' => 'express'
];

$ch = curl_init($url);
curl_setopt($ch, CURLOPT_POST, 1);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Authorization: Bearer ' . $api_key,
    'Content-Type: application/json'
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$response = curl_exec($ch);
curl_close($ch);

$result = json_decode($response, true);
print_r($result);

?>`}</code>
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="curl">
                <Card>
                  <CardHeader>
                    <CardTitle>Exemples cURL</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-2">Créer une expédition</h3>
                      <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto">
                        <code className="text-sm">{`curl -X POST https://api.terangalogix.com/v1/shipments \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "origin": "Dakar, Sénégal",
    "destination": "Paris, France",
    "weight": "2.5",
    "dimensions": "30x20x15",
    "service_type": "express"
  }'`}</code>
                      </pre>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Suivre une expédition</h3>
                      <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto">
                        <code className="text-sm">{`curl -X GET https://api.terangalogix.com/v1/shipments/TL123456/track \\
  -H "Authorization: Bearer YOUR_API_KEY"`}</code>
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};
