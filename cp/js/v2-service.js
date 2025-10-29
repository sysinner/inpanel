var in2CpService = {
  statusls: [
    {
      phase: "Running",
      title: "Running",
    },
    {
      phase: "Stopped",
      title: "Stopped",
    },
  ],

  OpActionList: [
    {
      action: "start",
      title: "Start",
      style: "success",
    },
    {
      action: "stop",
      title: "Stop",
      style: "warning",
    },
    {
      action: "destroy",
      title: "Destroy",
      style: "secondary",
    },
  ],
  inst_active: null,
};

in2CpService.Index = function () {
  inCp.TplFetch("v2/service/index", {
    callback: function (err, data) {
      if (err) {
        return;
      }
      $("#comp-content").html(data);
      in2CpGatewayService.DomainList();
    },
  });
};

in2CpGatewayService = {
  DomainRouteTypeList: [
    {
      title: "Pod/BoxPort",
      type: "pod",
    },
    {
      title: "IP/Port",
      type: "upstream",
    },
    {
      title: "Redirect",
      type: "redirect",
    },
  ],

  DomainSetDefault: {
    kind: "GatewayService_Domain",
    data: {
      meta: { name: "" },
      action: "start",
      zone_id: "",
    },
  },

  RouteSetDefault: {
    action: "start",
    type: "pod",
    path: "/",
    targets: [],
    _targets: "",
  },

  route_path_re: /^[0-9a-zA-Z.-~\/]{1,30}$/,
  route_pod_re: /^[0-9a-f]{16,20}\:[0-9]{1,5}$/,
};

in2CpGatewayService.DomainList = function () {
  let uri = "",
    options = {};

  var ep = valueui.newEventProxy("tpl", "rsp", function (tpl, rsp) {
    if (tpl) {
      $("#work-content").html(tpl);
    }
    inCp.OpToolsRefresh("#incp-service-gateway-domain-optools");

    var alert_id = "#incp-service-gateway-domain-list-alert";

    var errMsg = valueui.utilx.errorKindCheck(
      null,
      rsp,
      "GatewayService_DomainListResponse"
    );
    if (errMsg) {
      return valueui.alert.innerShow(alert_id, "error", errMsg);
    }

    if (!rsp.data) {
      rsp.data = {};
    }
    if (!rsp.data.domains) {
      rsp.data.domains = [];
    }
    options.owner_column = false;

    for (var i in rsp.data.domains) {
      if (
        !options.owner_column &&
        rsp.data.domains[i].meta.user != inCp.UserSession.username
      ) {
        options.owner_column = true;
      }

      if (!rsp.data.domains[i].action) {
        rsp.data.domains[i].action = "start";
      }
      for (var j in in2CpService.OpActionList) {
        if (in2CpService.OpActionList[j].action == rsp.data.domains[i].action) {
          rsp.data.domains[i].action_style = in2CpService.OpActionList[j].style;
        }
      }

      if (!rsp.data.domains[i].description) {
        rsp.data.domains[i].description = "";
      }
      if (!rsp.data.domains[i].zone_id) {
        rsp.data.domains[i].zone_id = "";
      }
      if (!rsp.data.domains[i].routes) {
        rsp.data.domains[i].routes = [];
      }
    }

    rsp.data._options = options;

    $(alert_id).hide();

    valueui.template.render({
      dstid: "incp-service-gateway-domain-list-box",
      tplid: "incp-service-gateway-domain-list-tpl",
      data: rsp.data,
      callback: function (err) {
        if (err) {
          return;
        }
      },
    });
  });

  ep.fail(function (err) {
    alert("ListRefresh error, Please try again later (EC:001)");
  });

  inCp.TplFetch("v2/service/domain-list", {
    callback: ep.done("tpl"),
  });

  inCp.Api2Cmd("api/gateway-domain-list" + uri, {
    callback: ep.done("rsp"),
  });
};

in2CpGatewayService.DomainSet = function (name) {
  var ep = valueui.newEventProxy(
    "tpl",
    "rsp",
    "zones",
    function (tpl, rsp, zones) {
      var alert_id = "#incp-service-gateway-domain-list-alert";

      var errMsg = valueui.utilx.errorKindCheck(
        null,
        rsp,
        "GatewayService_Domain"
      );
      if (errMsg) {
        return valueui.alert.innerShow(alert_id, "error", errMsg);
      }
      if (!rsp.data || !rsp.data.meta) {
        return;
      }

      errMsg = valueui.utilx.errorKindCheck(
        null,
        zones,
        "HostService_ZoneListResponse"
      );
      if (errMsg) {
        return valueui.alert.innerShow(alert_id, "error", errMsg);
      }

      if (!rsp.data.action) {
        rsp.data.action = "start";
      }
      if (!rsp.data.description) {
        rsp.data.description = "";
      }

      if (!rsp.data.options) {
        rsp.data.options = [];
      }

      if (rsp.data.meta.name != "") {
        rsp.data.meta_name_disabled = true;
      }

      if (!rsp.data.meta.user) {
        rsp.data.meta.user = inCp.UserSession.username;
      }

      if (inCp.ArrayLabelHas(rsp.data.options, "letsencrypt_enable", "on")) {
        rsp.data.option_letsencrypt_enable_checked = true;
      } else {
        rsp.data.option_letsencrypt_enable_checked = false;
      }

      if (!zones.data) {
        zones.data = {};
      }
      if (!zones.data.zones) {
        zones.data.zones = [];
        zones.data.zones.push({
          meta: {
            id: "unspec",
          },
        });
      }

      rsp.data._action_list = in2CpService.OpActionList;
      rsp.data._zone_list = zones.data.zones;

      valueui.modal.open({
        title: "Domain Set",
        tplsrc: tpl,
        width: 1000,
        height: 600,
        data: rsp.data,
        buttons: [
          {
            title: "Cancel",
            onclick: "valueui.modal.close()",
          },
          {
            title: "Save",
            onclick: "in2CpGatewayService.DomainSetCommit()",
            style: "btn-primary",
          },
        ],
      });
    }
  );

  ep.fail(function (err) {
    alert("ApiCmd error, Please try again later (EC:001)");
  });

  inCp.TplFetch("v2/service/domain-set", {
    callback: ep.done("tpl"),
  });

  inCp.Api2Cmd("api/host-zone-list", {
    callback: ep.done("zones"),
  });

  if (name && name.length > 0) {
    inCp.Api2Cmd("api/gateway-domain", {
      method: "POST",
      data: JSON.stringify({ name: name }),
      callback: ep.done("rsp"),
    });
  } else {
    ep.emit(
      "rsp",
      valueui.utilx.objectClone(in2CpGatewayService.DomainSetDefault)
    );
  }
};

in2CpGatewayService.DomainSetCommit = function () {
  var form = $("#incp-service-gateway-domain-set-form");
  var alert_id = "#incp-service-gateway-domain-set-alert";

  if (!form) {
    return;
  }

  var req = {
    meta: {
      name: form.find("input[name=meta_name]").val(),
      user: form.find("input[name=meta_user]").val(),
    },
    description: form.find("input[name=description]").val(),
    options: [],
  };

  req.zone_id = form.find("select[name=zone_id]").val();
  if (!req.zone_id) {
    req.zone_id = "";
  }

  req.action = form.find("select[name=action]").val();
  if (!req.action) {
    req.action = "";
  }

  var optValue = form
    .find("input[name=option_letsencrypt_enable]:checked")
    .val();
  if (optValue == "on") {
    req.options.push({
      name: "letsencrypt_enable",
      value: "on",
    });
  } else {
    req.options.push({
      name: "letsencrypt_enable",
      value: "off",
    });
  }

  inCp.Api2Cmd("api/gateway-domain-set", {
    method: "POST",
    data: JSON.stringify(req),
    callback: function (err, rsp) {
      var errMsg = valueui.utilx.errorKindCheck(
        err,
        rsp,
        "GatewayService_Domain"
      );
      if (errMsg) {
        return valueui.alert.innerShow(alert_id, "error", errMsg);
      }

      valueui.alert.innerShow(alert_id, "ok", "Successfully Updated");

      window.setTimeout(function () {
        valueui.modal.close();
        in2CpGatewayService.DomainList();
      }, 500);
    },
  });
};

in2CpGatewayService.DomainRouteList = function (name) {
  var ep = valueui.newEventProxy("tpl", "domain", function (tpl, domain) {
    var alert_id = "#incp-service-gateway-domain-route-list-alert";

    var errMsg = valueui.utilx.errorKindCheck(
      null,
      domain,
      "GatewayService_Domain"
    );
    if (errMsg) {
      return alert(errMsg);
    }

    if (!domain.data.routes) {
      domain.data.routes = [];
    }

    for (var i in domain.data.routes) {
      if (!domain.data.routes[i].path) {
        domain.data.routes[i].path = "/";
      }

      if (!domain.data.routes[i].type) {
        domain.data.routes[i].type = "pod";
      }

      if (!domain.data.routes[i].targets) {
        domain.data.routes[i].targets = [];
      }

      domain.data.routes[i]._targets = domain.data.routes[i].targets.join(";");
    }

    in2CpGatewayService.domainActive = valueui.utilx.objectClone(domain.data);

    domain.data._action_list = in2CpService.OpActionList;
    domain.data._type_list = in2CpGatewayService.DomainRouteTypeList;

    valueui.modal.open({
      id: "incp-service-gateway-domain-route-list-modal",
      title: "Domain Routes",
      tplsrc: tpl,
      width: 1200,
      height: 900,
      buttons: [
        {
          title: "Cancel",
          onclick: "valueui.modal.close()",
        },
        {
          title: "New Route",
          onclick: "in2CpGatewayService.DomainRouteSet()",
          style: "btn-primary",
        },
      ],
      callback: function () {
        if (domain.data.routes.length == 0) {
          return valueui.alert.innerShow(
            alert_id,
            "alert-info",
            "No Resource Route"
          );
        }

        valueui.template.render({
          dstid: "incp-service-gateway-domain-route-list",
          tplid: "incp-service-gateway-domain-route-list-tpl",
          data: domain.data,
        });
      },
    });
  });

  ep.fail(function (err) {
    alert("ApiCmd error, Please try again later (EC:001)");
  });

  inCp.TplFetch("v2/service/domain-route-list", {
    callback: ep.done("tpl"),
  });

  inCp.Api2Cmd("api/gateway-domain", {
    method: "POST",
    data: JSON.stringify({ name: name }),
    callback: ep.done("domain"),
  });
};

in2CpGatewayService.DomainRouteSet = function (path) {
  if (!in2CpGatewayService.domainActive) {
    return;
  }

  var route = null;
  if (path) {
    for (var i in in2CpGatewayService.domainActive.routes) {
      if (in2CpGatewayService.domainActive.routes[i].path == path) {
        route = valueui.utilx.objectClone(
          in2CpGatewayService.domainActive.routes[i]
        );
        break;
      }
    }
  }
  if (!route) {
    route = valueui.utilx.objectClone(in2CpGatewayService.RouteSetDefault);
  }
  if (!route.type) {
    route.type = "pod";
  }
  if (!route.targets) {
    route.targets = [];
  }
  route._targets = route.targets.join(";");

  route._actions = in2CpService.OpActionList;
  route._types = in2CpGatewayService.DomainRouteTypeList;

  in2CpGatewayService.domainActiveRoute = route;

  valueui.modal.open({
    id: "incp-service-gateway-domain-route-set-modal",
    title: "Route Setup",
    tpluri: inCp.TplPath("v2/service/domain-route-set"),
    data: route,
    callback: function (err, data) {
      $("#incp-service-gateway-domain-route-set-type-" + route.type).css({
        display: "block",
      });
    },
    buttons: [
      {
        title: "Cancel",
        onclick: "valueui.modal.close()",
      },
      {
        title: "Save",
        onclick: "in2CpGatewayService.DomainRouteSetCommit()",
        style: "btn-primary",
      },
    ],
  });
};

in2CpGatewayService.DomainRouteSetTypeOnChange = function (elem) {
  if (!in2CpGatewayService.domainActiveRoute) {
    return;
  }

  if (!elem) {
    return;
  }

  var typeid = $(elem).val();
  if (in2CpGatewayService.domainActiveRoute.type == typeid) {
    return;
  }

  $(
    "#incp-service-gateway-domain-route-set-type-" +
      in2CpGatewayService.domainActiveRoute.type
  ).css({
    display: "none",
  });
  $("#incp-service-gateway-domain-route-set-type-" + typeid).css({
    display: "block",
  });

  in2CpGatewayService.domainActiveRoute.type = typeid;
};

in2CpGatewayService.DomainRouteSetCommit = function () {
  var alert_id = "#incp-service-gateway-domain-route-set-alert";

  var form = $("#incp-service-gateway-domain-route-set-form");
  if (!form) {
    return;
  }

  var req = {
    meta: {
      name: in2CpGatewayService.domainActive.meta.name,
    },
    routes: [],
  };

  try {
    var path = form.find("input[name=route_path]").val();
    if (!path || !in2CpGatewayService.route_path_re.test(path)) {
      throw "Invalid BaseURI";
    }

    var action = form.find("input[name=route_action]:checked").val();
    if (!action) {
      throw "Invalid Action";
    }

    var type = form.find("select[name=route_type]").val();
    if (!type) {
      throw "Invalid Type";
    }

    var targets = [];
    switch (type) {
      case "pod":
        var tg = form.find("input[name=route_pod_targets]").val();
        if (!tg || !in2CpGatewayService.route_pod_re.test(tg)) {
          throw "Invalid Pod-ID:Port";
        }
        targets.push(tg);
        break;

      case "upstream":
        var tg = form.find("input[name=route_upstream_targets]").val();
        if (!tg) {
          throw "Invalid Ip:Port";
        }
        targets = tg.split(";");
        break;

      case "redirect":
        var tg = form.find("input[name=route_redirect_targets]").val();
        if (!tg) {
          throw "Invalid Redirect URL";
        }
        targets.push(tg);
        break;
    }

    req.routes.push({
      path: path,
      type: type,
      targets: targets,
      action: action,
    });
  } catch (err) {
    return valueui.alert.innerShow(alert_id, "error", err);
  }

  inCp.Api2Cmd("api/gateway-domain-route-set", {
    method: "POST",
    data: JSON.stringify(req),
    callback: function (err, rsp) {
      var errMsg = valueui.utilx.errorKindCheck(
        err,
        rsp,
        "GatewayService_Domain"
      );
      if (errMsg) {
        return valueui.alert.innerShow(alert_id, "error", errMsg);
      }

      in2CpGatewayService.domainActive = null;
      valueui.alert.innerShow(alert_id, "ok", "Successfully Updated");

      window.setTimeout(function () {
        valueui.modal.close();
        in2CpGatewayService.DomainList();
      }, 500);
    },
  });
};
