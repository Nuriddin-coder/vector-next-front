"use client";
import { hoc } from "@/utils";
import React from "react";
import { useHelpProps } from "../props";
import { Drawer, Layout, Menu, theme } from "antd";
const { Content } = Layout;
import { MenuUnfoldOutlined } from "@ant-design/icons";
import Sider from "antd/es/layout/Sider";
import { RequestForm } from "../component/requestForm";

export const HelpPage = hoc(useHelpProps, (props) => {
  const {
    defaultOpenKeys,
    answerData,
    pathDiver,
    isAnswerFetching,
    locale,
    keyTab,
    setTab,
    menuData,
    open,
    onClose,
    showDrawer,
    // t,
  } = props;

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();


  return (
    <>
      <Layout>
        <div>
          {/* Drawer */}
          <>
            <span
              className="mt-[90px] w-[35px] h-[35px] rounded-md border-1 cursor-pointer flex items-center justify-center ml-9 xl:hidden"
              onClick={showDrawer}
            >
              <MenuUnfoldOutlined />
            </span>
            <Drawer
              width={305}
              // title="Basic Drawer"
              // closable={{ "aria-label": "Close Button" }}
              onClose={onClose}
              closable={false}
              open={open}
              placement="left"
            >
              <Layout>
                <Sider
                  className="no-scrollbar w-full"
                  style={{
                    background: colorBgContainer,
                    borderRadius: 10,
                    scrollbarWidth: "none", // Firefox
                  }}
                  width={280}
                >
                  {menuData?.length && (
                    <Menu
                      className="custom_menu"
                      mode="inline"
                      selectedKeys={keyTab ? [keyTab] : []}
                      defaultSelectedKeys={[keyTab]}
                      defaultOpenKeys={[defaultOpenKeys]}
                      style={{ height: "100%", width: "100%" }}
                      items={menuData}
                      onClick={({ keyPath }) => {
                        const [childTabId, parentTabId] = keyPath;
                        setTab(childTabId, parentTabId);
                        onClose();
                      }}
                    />
                  )}
                </Sider>
              </Layout>
            </Drawer>
          </>
        </div>
        <div className="xl:mt-[80px] xl:mb-[110px] container">
          <Layout
            style={{
              padding: "24px 0",
              borderRadius: borderRadiusLG,
            }}
          >
            <Sider
              onCollapse={(collapsed) => {
                console.log("collapsed", collapsed);
              }}
              className="hidden xl:block lg:overflow-y-scroll"
              style={{
                background: colorBgContainer,
                borderRadius: 10,
                height: "calc(100vh-120px)",
                scrollbarWidth: "none",
                // "&::WebkitScrollbar": { display: "none" },
              }}
              width={280}
            >
              {menuData?.length && (
                <Menu
                  className="custom_menu"
                  mode="inline"
                  selectedKeys={keyTab ? [keyTab] : []}
                  defaultSelectedKeys={[keyTab]}
                  defaultOpenKeys={[defaultOpenKeys]}
                  style={{ height: "100%" }}
                  items={menuData}
                  onClick={({ keyPath }) => {
                    const [childTabId, parentTabId] = keyPath;
                    setTab(childTabId, parentTabId);
                  }}
                />
              )}
            </Sider>

            <Content
              className="bg-white h-[calc(100vh-120px)] overflow-y-scroll rounded-md"
              style={{ padding: "0 24px", minHeight: 280, marginLeft: 20 }}
            >
              {isAnswerFetching ? (
                "loading...."
              ) : (
                <div className="pt-4">
                  {answerData?.title && (
                    <h1 className="font-bold text-2xl">
                      {answerData?.title[locale]}
                    </h1>
                  )}
                  {answerData?.description && (
                    <p
                      dangerouslySetInnerHTML={{
                        __html: answerData?.description[locale],
                      }}
                    ></p>
                  )}
                  {keyTab === "form" && (
                    <div>
                      <RequestForm formType={pathDiver ? 3 : 1} />
                    </div>
                  )}
                </div>
              )}
            </Content>
          </Layout>
        </div>
      </Layout>
    </>
  );
});
