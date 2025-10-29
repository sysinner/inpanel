<div class="incp-div-light">
  <div id="incp-service-gateway-domain-list-alert" class="incp-hide"></div>
  <div id="incp-service-gateway-domain-list-box"></div>
</div>

<script type="text/html" id="incp-service-gateway-domain-list-tpl">
  <table class="table table-hover valign-middle">
    <thead>
      <tr>
        <th>Domain</th>
        {[? it._options.ops_mode || it._options.owner_column]}
        <th>Owner</th>
        {[?]}
        <th>Zone</th>
        <th>Action</th>
        <th>Description</th>
        <th>Route</th>
        <th>Updated</th>
        <th></th>
      </tr>
    </thead>
    <tbody id="incp-service-gateway-domain-list">
      {[~it.domains :v]}
      <tr>
        <td>{[=v.meta.name]}</td>
        {[? it._options.ops_mode || it._options.owner_column]}
        <td class="incp-ctn-hover">{[=v.meta.user]}</td>
        {[?]}
        <td>{[=v.zone_id]}</td>
        <td><span class="badge bg-{[=v.action_style]}">{[=v.action]}</span></td>
        <td>{[=v.description]}</td>
        <td>
          <button
            class="btn btn-outline-dark btn-sm"
            onclick="in2CpGatewayService.DomainRouteList('{[=v.meta.name]}')"
            style="width:40px"
          >
            {[=v.routes.length]}
          </button>
        </td>
        <td>
          {[=valueui.utilx.unixMillisecondFormat(v.meta.updated, "Y-m-d")]}
        </td>
        <td align="right">
          <button
            class="btn btn-sm btn-outline-primary"
            onclick="in2CpGatewayService.DomainSet('{[=v.meta.name]}')"
          >
            <span class="fa fa-cog"></span>
            Setting
          </button>
        </td>
      </tr>
      {[~]}
    </tbody>
  </table>
</script>

<script type="text/html" id="incp-service-gateway-domain-optools">
  <li class="incp-btn incp-btn-primary">
    <a href="#" onclick="in2CpGatewayService.DomainSet()"> Add Domain </a>
  </li>
</script>

<script type="text/html" id="incp-mod-domain-new-tpl">
  <div id="incp-mod-domain-new-alert"></div>

  <table class="incp-formtable" id="incp-mod-domain-new-form">
    <tbody>
      <tr>
        <td width="200px">Name</td>
        <td class="">
          <input type="text" class="form-control" name="meta_name" value="" />
        </td>
      </tr>

      {[? it._options.user_groups]}
      <tr>
        <td width="260px">Owner</td>
        <td>
          <select
            name="incp-mod-domain-new-meta-user"
            id="incp-mod-domain-new-meta-user"
            class="form-control"
          >
            {[~it._options.user_groups :v]}
            <option value="{[=v]}">{[=v]}</option>
            {[~]}
          </select>
        </td>
      </tr>
      {[?]}
    </tbody>
  </table>
</script>
