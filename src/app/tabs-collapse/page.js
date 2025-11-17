"use client";

import { Tabs, Collapse } from "antd";

const { Panel } = Collapse;

export default function TabsCollapsePage() {
  return (
    <div style={{ padding: 40, maxWidth: 800, margin: "0 auto" }}>
      <h1 style={{ marginBottom: 20 }}>Assignment 18 - Tabs & Collapse</h1>

      <Tabs
        defaultActiveKey="1"
        items={[
          {
            key: "1",
            label: "Profile",
            children: (
              <div>
                <h3>profile lionel </h3>
                <p>lionel liauw .</p>
              </div>
            ),
          },
          {
            key: "2",
            label: "Settings",
            children: (
              <div>
                <h3>Settings</h3>
                <p>setting ap aja.</p>
              </div>
            ),
          },
          {
            key: "3",
            label: "Help",
            children: (
              <div>
                <h3>Help Center</h3>
                <Collapse accordion style={{ marginTop: 20 }}>
                  <Panel header="FAQ 1" key="1">
                    <p>faq1.</p>
                  </Panel>

                  <Panel header="FAQ 2" key="2">
                    <p>faq2.</p>
                  </Panel>
                </Collapse>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
